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
  cpl: number
  leads: number
  roas: number
  impressions: number
  frequency: number
  saturationPct: number
  efficiencyScore: number
  confidenceLow: number
  confidenceHigh: number
  aiInsight: string
  curvePoints: number[]
}

const PLATFORM_MODEL = {
  Meta: { cpm: 132, baseCtr: 1.72, cvr: 0.064, avgOrder: 1480, lpvRate: 0.84 },
  Google: { cpm: 204, baseCtr: 2.48, cvr: 0.076, avgOrder: 1950, lpvRate: 0.91 },
  Omni: { cpm: 162, baseCtr: 2.15, cvr: 0.074, avgOrder: 1760, lpvRate: 0.88 },
} as const

const GOAL_PARAMS = {
  Leads: { ctrDelta: 0.18, cvrMult: 1.0, reachFactor: 0.64, valuePerConv: 460 },
  Sales: { ctrDelta: -0.14, cvrMult: 0.56, reachFactor: 0.58, valuePerConv: 1650 },
  Awareness: { ctrDelta: 0.42, cvrMult: 0.24, reachFactor: 0.85, valuePerConv: 180 },
} as const

export function simulateCampaign({
  goal,
  platform,
  budget,
  audience,
  aiOptimized,
}: CampaignInputs): CampaignMetrics {
  const model = PLATFORM_MODEL[platform]
  const goalCfg = GOAL_PARAMS[goal]
  const safeBudget = Math.max(5000, budget)
  const safeAudience = Math.max(50000, audience)

  const aiCpmBoost = aiOptimized ? 0.91 : 1.0
  const aiCtrBoost = aiOptimized ? 1.18 : 1.0
  const aiCvrBoost = aiOptimized ? 1.24 : 1.0

  const effectiveCpm = model.cpm * aiCpmBoost
  const rawImpressions = (safeBudget / effectiveCpm) * 1000

  // Saturation & diminishing returns curve based on budget-to-audience pressure
  const pressure = rawImpressions / safeAudience
  const saturationRatio = Math.min(0.95, 1 - Math.exp(-pressure * 0.65))
  const fatiguePenalty = 1 / (1 + Math.pow(Math.max(0, pressure - 1.4), 1.35) * 0.22)

  const reach = Math.round(Math.min(safeAudience * 0.92, rawImpressions * goalCfg.reachFactor * (1 - saturationRatio * 0.25)))
  const frequency = Number((rawImpressions / Math.max(1, reach)).toFixed(2))

  const ctr = Math.max(0.35, (model.baseCtr + goalCfg.ctrDelta) * aiCtrBoost * fatiguePenalty)
  const clicks = Math.round(rawImpressions * (ctr / 100))
  const landingViews = Math.round(clicks * model.lpvRate)
  const cpc = clicks > 0 ? safeBudget / clicks : 0

  const effectiveCvr = model.cvr * goalCfg.cvrMult * aiCvrBoost * (0.85 + 0.15 * fatiguePenalty)
  const leads = Math.max(1, Math.round(landingViews * effectiveCvr))
  const cpl = leads > 0 ? safeBudget / leads : 0

  const revenueBase = goal === 'Sales' ? model.avgOrder : goalCfg.valuePerConv
  const roas = goal === 'Awareness' ? 0 : Number(((leads * revenueBase) / safeBudget).toFixed(2))

  // AI Efficiency Score (0-100)
  const freqScore = frequency <= 2.8 ? 35 : Math.max(10, 35 - (frequency - 2.8) * 9)
  const aiScore = aiOptimized ? 28 : 14
  const scaleBalance = Math.min(37, (Math.log10(safeAudience / 50000 + 1) * 18) + (fatiguePenalty * 19))
  const efficiencyScore = Math.round(Math.min(99, Math.max(38, freqScore + aiScore + scaleBalance)))

  const variance = aiOptimized ? 0.11 : 0.18
  const confidenceLow = Math.max(1, Math.round(leads * (1 - variance)))
  const confidenceHigh = Math.max(confidenceLow + 1, Math.round(leads * (1 + variance)))

  // Generate 14-day AI projected curve
  const curvePoints = Array.from({ length: 14 }, (_, day) => {
    const learningPhase = Math.min(1, 0.42 + (day / 13) * 0.58)
    const aiRamp = aiOptimized ? Math.pow(learningPhase, 0.72) : learningPhase * 0.9
    const wave = Math.sin(day * 0.85) * 0.06
    const satDrag = saturationRatio > 0.65 ? (day / 13) * 0.12 : 0
    return Math.max(0.12, Math.min(0.96, 0.22 + aiRamp * 0.66 + wave - satDrag))
  })

  let aiInsight = 'Balanced budget-to-audience ratio with healthy frequency.'
  if (frequency > 3.2) {
    aiInsight = 'High ad frequency detected — expand audience size or rotate creatives to avoid fatigue.'
  } else if (!aiOptimized) {
    aiInsight = 'Enable AI Bidding (Advantage+ / PMax) to unlock an estimated +18–24% conversion efficiency.'
  } else if (platform === 'Omni') {
    aiInsight = 'Omni-channel mix captures high-intent Search while retargeting across Meta feeds.'
  } else if (safeBudget >= 150000 && safeAudience < 300000) {
    aiInsight = 'Budget is outpacing audience pool — broaden targeting to sustain marginal CPA.'
  }

  return {
    reach,
    clicks,
    landingViews,
    ctr: Number(ctr.toFixed(2)),
    cpc: Number(cpc.toFixed(2)),
    cpl: Number(cpl.toFixed(0)),
    leads,
    roas,
    impressions: Math.round(rawImpressions),
    frequency,
    saturationPct: Math.round(saturationRatio * 100),
    efficiencyScore,
    confidenceLow,
    confidenceHigh,
    aiInsight,
    curvePoints,
  }
}
