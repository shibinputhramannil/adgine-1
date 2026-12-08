import { GeminiAiIcon, GoogleAdsIcon, MetaAdsIcon } from './BrandIcons'

export function BackgroundLayer() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-bg__orb ambient-bg__orb--cyan" />
      <div className="ambient-bg__orb ambient-bg__orb--indigo" />
      <div className="ambient-bg__orb ambient-bg__orb--blue" />
      <div className="ambient-bg__grain" />

      <div className="ambient-bg__icon ambient-bg__icon--meta">
        <MetaAdsIcon size={250} />
      </div>
      <div className="ambient-bg__icon ambient-bg__icon--google">
        <GoogleAdsIcon size={205} />
      </div>
      <div className="ambient-bg__icon ambient-bg__icon--ai">
        <GeminiAiIcon size={180} />
      </div>
    </div>
  )
}
