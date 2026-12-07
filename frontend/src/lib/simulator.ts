export type CampaignGoal = 'Leads' | 'Sales' | 'Awareness'
export type AdPlatform = 'Meta' | 'Google' | 'Omni'

export interface CampaignInputs {
  goal: CampaignGoal
  platform: AdPlatform
  budget: number
  audience: number
  aiOptimized: boolean
}

export interface CampaignMetrics {
  reach: number
  clicks: number
  landingViews: number
  ctr: number
  cpc: number
  cpm: number
  cpl: number
  leads: number
  roas: number
  impressions: number
  frequency: number
  /** Share of the audience pool already reached (0–100). */
  saturationPct: number
  /** How much conversion data the ad platform gets to learn from (0–100). */
  learningPct: number
  weeklyConversions: number
  efficiencyScore: number
  confidenceLow: number
  confidenceHigh: number
  aiInsight: string
  curvePoints: number[]
}

/*
 * Campaign model (illustrative, calibrated to typical Indian education / services accounts).
 *
 *  1. Auction pressure   – CPM rises with the log of spend and when the audience is small.
 *  2. Reach              – random-exposure (Poisson) model:  reach = A · (1 − e^(−p·e)),
 *                          p = impressions / audience, e = delivery evenness of the objective.
 *  3. Frequency fatigue  – CTR and conversion rate decay once average frequency passes ~2.
 *  4. Learning signal    – ad platforms need ~50 conversions / week to optimise. AI bidding
 *                          gains scale with that signal (power-law), not a flat bonus.
 *  5. Uncertainty        – 80 % interval from Poisson noise plus model error.
 */
const PLATFORM = {
  Meta: { cpm: 140, ctr: 1.5, lpv: 0.8, cvr: 0.035, aov: 1480, auction: 0.2 },
  Google: { cpm: 380, ctr: 3.0, lpv: 0.9, cvr: 0.05, aov: 1950, auction: 0.14 },
  Omni: { cpm: 230, ctr: 2.2, lpv: 0.86, cvr: 0.046, aov: 1760, auction: 0.17 },
} as const

const GOAL = {
  Leads: { ctrDelta: 0.15, cvr: 1, evenness: 0.85, value: 460, refCost: 300 },
  Sales: { ctrDelta: -0.15, cvr: 0.5, evenness: 0.8, value: 0, refCost: 900 },
  Awareness: { ctrDelta: 0.35, cvr: 0.2, evenness: 1, value: 0, refCost: 0 },
} as const

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

interface Core extends Omit<CampaignMetrics, 'aiInsight'> {
  coverage: number
}

function run({ goal, platform, budget, audience, aiOptimized }: CampaignInputs): Core {
  const plat = PLATFORM[platform]
  const goalCfg = GOAL[goal]
  const spend = Math.max(5000, budget)
  const pool = Math.max(50000, audience)
  const deliverable = pool * 0.92

  // 1. Auction pressure -> effective CPM
  const spendPressure = 1 + plat.auction * Math.log(1 + spend / 50000)
  const scarcity = 1 + 0.22 * Math.max(0, Math.log(400000 / pool))
  const cpm = plat.cpm * spendPressure * scarcity * (aiOptimized ? 0.93 : 1)
  const impressions = (spend / cpm) * 1000

  // 2. Reach (Poisson random exposure) and frequency
  const pressure = impressions / deliverable
  const reach = Math.max(1, deliverable * (1 - Math.exp(-pressure * goalCfg.evenness)))
  const frequency = impressions / reach
  const coverage = reach / pool

  // 3. Fatigue
  const ctrFatigue = 1 / (1 + 0.12 * Math.pow(Math.max(0, frequency - 1.8), 1.2))
  const cvrFatigue = (1 - 0.3 * coverage * coverage) / (1 + 0.05 * Math.max(0, frequency - 3))

  // 4. Learning signal, measured on the un-optimised baseline
  const baseCtr = Math.max(0.3, (plat.ctr + goalCfg.ctrDelta) * ctrFatigue)
  const baseCvr = plat.cvr * goalCfg.cvr * cvrFatigue
  const baseConversions = impressions * (baseCtr / 100) * plat.lpv * baseCvr
  const weeklyConversions = (baseConversions * 7) / 30
  const signal = clamp(weeklyConversions / 50, 0, 1)
  const aiStrength = aiOptimized ? Math.pow(signal, 0.6) : 0

  const ctr = Math.max(0.3, baseCtr * (1 + 0.08 * aiStrength))
  const cvr = baseCvr * (1 + 0.18 * aiStrength)

  const clicks = impressions * (ctr / 100)
  const landingViews = clicks * plat.lpv
  const leadsExact = Math.max(1, landingViews * cvr)
  const leads = Math.max(1, Math.round(leadsExact))
  const cpc = clicks > 0 ? spend / clicks : 0
  const cpl = spend / leadsExact

  const value = goal === 'Sales' ? plat.aov : goalCfg.value
  const roas = goal === 'Awareness' ? 0 : (leadsExact * value) / spend

  // 5. 80 % interval: Poisson noise + model error
  const modelError = aiOptimized ? 0.07 : 0.12
  const sd = Math.sqrt(leadsExact + Math.pow(leadsExact * modelError, 2))
  const confidenceLow = Math.max(1, Math.round(leadsExact - 1.2816 * sd))
  const confidenceHigh = Math.max(confidenceLow + 1, Math.round(leadsExact + 1.2816 * sd))

  // Efficiency score: cost (40) + frequency health (25) + learning (20) + audience headroom (15)
  const costRatio = goal === 'Awareness' ? plat.cpm / cpm : goalCfg.refCost / cpl
  const costScore = (clamp(costRatio, 0, 1.4) / 1.4) * 40
  const freqScore = 25 * Math.exp(-0.35 * Math.max(0, frequency - 2.5))
  const learnScore = 15 * signal + (aiOptimized ? 5 * signal : 0)
  const headroom = 15 * (1 - clamp((coverage - 0.6) / 0.4, 0, 1))
  const efficiencyScore = Math.round(clamp(costScore + freqScore + learnScore + headroom, 30, 99))

  // 14-day delivery curve: learning ramp x cumulative fatigue x weekday seasonality
  const tau = aiOptimized ? 2.2 + 3.5 * (1 - signal) : 4.2
  const season = [1, 1.01, 1.03, 1.04, 1, 0.94, 0.9]
  const quality = 0.65 + (0.35 * efficiencyScore) / 100
  const curvePoints = Array.from({ length: 14 }, (_, day) => {
    const learning = 1 - Math.exp(-(day + 1) / tau)
    const cumulativeFreq = 1 + ((frequency - 1) * (day + 1)) / 14
    const fatigue = 1 / (1 + 0.1 * Math.pow(Math.max(0, cumulativeFreq - 2), 1.2))
    return clamp(0.12 + 0.84 * learning * fatigue * season[day % 7] * quality, 0.12, 0.96)
  })

  return {
    reach: Math.round(reach),
    clicks: Math.round(clicks),
    landingViews: Math.round(landingViews),
    ctr: Number(ctr.toFixed(2)),
    cpc: Number(cpc.toFixed(2)),
    cpm: Number(cpm.toFixed(0)),
    cpl: Number(cpl.toFixed(0)),
    leads,
    roas: Number(roas.toFixed(2)),
    impressions: Math.round(impressions),
    frequency: Number(frequency.toFixed(2)),
    saturationPct: Math.round(clamp(coverage, 0, 1) * 100),
    learningPct: Math.round(signal * 100),
    weeklyConversions: Math.round(weeklyConversions),
    efficiencyScore,
    confidenceLow,
    confidenceHigh,
    curvePoints,
    coverage,
  }
}

export function simulateCampaign(inputs: CampaignInputs): CampaignMetrics {
  const { coverage, ...core } = run(inputs)
  const { goal, platform, aiOptimized, budget, audience } = inputs

  let aiInsight = 'Balanced budget-to-audience ratio with healthy frequency.'
  if (core.frequency > 3.5) {
    aiInsight = `Average frequency is ${core.frequency.toFixed(1)}x — widen the audience or rotate creatives before fatigue cuts CTR.`
  } else if (core.learningPct < 60 && goal !== 'Awareness') {
    aiInsight = `About ${core.weeklyConversions} conversions a week — below the ~50 platforms need to learn. Raise budget or optimise for an earlier funnel event.`
  } else if (!aiOptimized) {
    const withAi = run({ ...inputs, aiOptimized: true })
    const lift = Math.round((withAi.leads / Math.max(1, core.leads) - 1) * 100)
    aiInsight = lift > 0
      ? `Switching on AI bidding (Advantage+ / PMax) adds roughly ${lift}% more ${goal === 'Sales' ? 'conversions' : 'leads'} in this model.`
      : 'AI bidding adds little at this volume — build conversion data first.'
  } else if (coverage > 0.75) {
    aiInsight = `This spend reaches ${Math.round(coverage * 100)}% of the pool — the audience is nearly exhausted. Widen targeting to keep CPA stable.`
  } else if (budget >= 150000 && audience < 300000) {
    aiInsight = 'Budget is outpacing the audience pool — broaden targeting to sustain marginal CPA.'
  } else if (platform === 'Omni') {
    aiInsight = 'The omni mix captures high-intent Search demand while retargeting across Meta feeds.'
  }

  return { ...core, aiInsight }
}
