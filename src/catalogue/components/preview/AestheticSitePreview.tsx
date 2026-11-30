import { useEffect, type CSSProperties } from 'react';
import type { AestheticDirection } from '../../data/aesthetics';
import { ensureCatalogueFonts } from '../../fonts';
import { PreviewFooter } from './PreviewFooter';
import { PreviewHero } from './PreviewHero';
import { PreviewNavigation } from './PreviewNavigation';
import { PreviewProof } from './PreviewProof';
import { PreviewServices } from './PreviewServices';

export interface AestheticSitePreviewProps {
  direction: AestheticDirection;
  mode: 'thumbnail' | 'full' | 'compare';
  onInteractLabel?: (label: string) => void;
}

type PreviewThemeStyle = CSSProperties & Record<`--cat-${string}`, string>;

export function AestheticSitePreview({
  direction,
  mode,
  onInteractLabel,
}: AestheticSitePreviewProps): JSX.Element {
  useEffect(() => {
    ensureCatalogueFonts();
  }, []);

  const handleInteract = (label: string) => {
    onInteractLabel?.(label);
  };

  const { palette, typography, structuralArchetype } = direction;

  const themeVars: PreviewThemeStyle = {
    '--cat-bg': palette.bg,
    '--cat-surface': palette.surface,
    '--cat-ink': palette.ink,
    '--cat-muted': palette.muted,
    '--cat-accent': palette.accent,
    '--cat-accent-ink': palette.accentInk,
    '--cat-border': palette.border,
    '--cat-display-font': typography.displayFont,
    '--cat-body-font': typography.bodyFont,
    '--cat-mono-font': typography.monoFont,
  };

  return (
    <div className="preview-stage-frame" data-mode={mode}>
      <article
        className={`aesthetic-preview-root ap-theme-${direction.id} ap-mode-${mode}`}
        data-aesthetic={direction.id}
        data-mode={mode}
        data-nav={structuralArchetype.navVariant}
        data-hero={structuralArchetype.heroVariant}
        data-services={structuralArchetype.servicesVariant}
        data-proof={structuralArchetype.proofVariant}
        data-footer={structuralArchetype.footerVariant}
        aria-label={`${direction.name} clinic website preview`}
        style={themeVars}
      >
        <PreviewNavigation direction={direction} mode={mode} onInteract={handleInteract} />
        <PreviewHero direction={direction} mode={mode} onInteract={handleInteract} />
        <PreviewServices direction={direction} mode={mode} onInteract={handleInteract} />
        <PreviewProof direction={direction} mode={mode} onInteract={handleInteract} />
        <PreviewFooter direction={direction} mode={mode} onInteract={handleInteract} />
      </article>
    </div>
  );
}
