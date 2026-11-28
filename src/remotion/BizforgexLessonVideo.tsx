import React from 'react';
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { AcademyDayModule } from '../data/academyData';

export interface LessonVideoProps {
  module: AcademyDayModule;
}

export const BizforgexLessonVideo: React.FC<LessonVideoProps> = ({ module }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene 1: Intro (0s - 6s)
  const introTitleOpacity = interpolate(frame, [0, 0.5 * fps], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1)
  });

  const introTranslateY = interpolate(frame, [0, 0.6 * fps], [28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1)
  });

  // Overall progress bar across 24s (720 frames at 30fps)
  const progressRatio = interpolate(frame, [0, 24 * fps], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A1C37',
        fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif',
        color: '#ffffff'
      }}
    >
      {/* Scene 1: Cover & Curriculum Overview (0 - 6s) */}
      <Sequence from={0} durationInFrames={6 * fps} premountFor={fps}>
        <AbsoluteFill
          style={{
            padding: '72px 84px',
            justifyContent: 'center',
            background: 'radial-gradient(circle at 18% 20%, #0F2E5A 0%, #0A1C37 70%)'
          }}
        >
          <div
            style={{
              opacity: introTitleOpacity,
              translate: `0px ${introTranslateY}px`
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: 'rgba(2, 125, 155, 0.25)',
                border: '2px solid #38BDF8',
                color: '#7DD3FC',
                padding: '8px 20px',
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 24
              }}
            >
              {module.code} • DAY {module.day} • {module.track}
            </div>

            <h1
              style={{
                fontSize: 52,
                fontWeight: 900,
                lineHeight: 1.12,
                marginBottom: 22,
                maxWidth: 1050
              }}
            >
              {module.title}
            </h1>

            <p style={{ fontSize: 24, color: '#CBD5E1', maxWidth: 960, lineHeight: 1.45, marginBottom: 38 }}>
              {module.summary}
            </p>

            <div style={{ display: 'flex', gap: 24 }}>
              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(148,163,184,0.3)',
                  borderRadius: 16,
                  padding: '20px 28px',
                  flex: 1
                }}
              >
                <div style={{ fontSize: 32, fontWeight: 900, color: '#38BDF8' }}>{module.theoryHours} Hours</div>
                <div style={{ fontSize: 18, color: '#E2E8F0', marginTop: 4 }}>SOP Theory &amp; Portal Rules</div>
              </div>
              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(148,163,184,0.3)',
                  borderRadius: 16,
                  padding: '20px 28px',
                  flex: 1
                }}
              >
                <div style={{ fontSize: 32, fontWeight: 900, color: '#34D399' }}>{module.handsOnHours} Hours</div>
                <div style={{ fontSize: 18, color: '#E2E8F0', marginTop: 4 }}>Interactive Portal Simulator</div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Scene 2: 3-Hour Theory Topics Breakdown (6s - 13s) */}
      <Sequence from={6 * fps} durationInFrames={7 * fps} premountFor={fps}>
        <TheoryTopicsScene module={module} />
      </Sequence>

      {/* Scene 3: 4-Step Operational Workflow + Traps (13s - 21s) */}
      <Sequence from={13 * fps} durationInFrames={8 * fps} premountFor={fps}>
        <WorkflowScene module={module} />
      </Sequence>

      {/* Scene 4: Action Callout (21s - 24s) */}
      <Sequence from={21 * fps} durationInFrames={3 * fps} premountFor={fps}>
        <ClosingLabScene module={module} />
      </Sequence>

      {/* Bottom Live Timeline Progress Strip */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: 'rgba(255,255,255,0.1)'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressRatio}%`,
            backgroundColor: '#38BDF8'
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const TheoryTopicsScene: React.FC<{ module: AcademyDayModule }> = ({ module }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', color: '#0A1C37', padding: '64px 80px' }}>
      <div style={{ fontSize: 18, fontWeight: 800, color: '#027D9B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
        Part 1 • 3-Hour Study Syllabus
      </div>
      <h2 style={{ fontSize: 44, fontWeight: 900, marginBottom: 34 }}>Core Concepts &amp; Portal Rules</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {module.theoryTopics.slice(0, 3).map((t, idx) => {
          const delay = idx * 0.6 * fps;
          const opacity = interpolate(frame, [delay, delay + 0.5 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          });
          const translateX = interpolate(frame, [delay, delay + 0.5 * fps], [-28, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1)
          });

          return (
            <div
              key={idx}
              style={{
                opacity,
                translate: `${translateX}px 0px`,
                backgroundColor: '#ffffff',
                border: '2px solid #E2E8F0',
                borderLeft: '8px solid #027D9B',
                borderRadius: 18,
                padding: '22px 28px',
                boxShadow: '0 8px 20px rgba(10, 28, 55, 0.06)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#0A1C37' }}>{t.topic}</span>
                <span style={{ fontSize: 16, fontWeight: 800, color: '#027D9B', backgroundColor: '#E0F2FE', padding: '4px 14px', borderRadius: 999 }}>
                  {t.duration}
                </span>
              </div>
              <p style={{ fontSize: 18, color: '#475569', lineHeight: 1.4 }}>{t.notes[0]}</p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const WorkflowScene: React.FC<{ module: AcademyDayModule }> = ({ module }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A1C37', color: '#ffffff', padding: '60px 72px' }}>
      <div style={{ fontSize: 18, fontWeight: 800, color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
        Part 2 • Bizforgex Execution Workflow
      </div>
      <h2 style={{ fontSize: 42, fontWeight: 900, marginBottom: 32 }}>4-Step Operations Flow &amp; Rejection Traps</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {module.workflow.slice(0, 4).map((wf, idx) => {
          const delay = idx * 0.7 * fps;
          const opacity = interpolate(frame, [delay, delay + 0.5 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          });
          const scale = interpolate(frame, [delay, delay + 0.5 * fps], [0.94, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
          });

          return (
            <div
              key={wf.step}
              style={{
                opacity,
                scale: String(scale),
                backgroundColor: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: 18,
                padding: '22px 24px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 16, fontWeight: 900, color: '#38BDF8' }}>
                  STEP 0{wf.step} • {wf.actor.toUpperCase()}
                </span>
                <span style={{ fontSize: 15, fontWeight: 700, color: '#34D399' }}>SLA: {wf.sla}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{wf.title}</div>
              <div style={{ fontSize: 16, color: '#CBD5E1', lineHeight: 1.4, marginBottom: 10 }}>{wf.action}</div>
              <div style={{ fontSize: 14, color: '#FDE68A', backgroundColor: 'rgba(245, 158, 11, 0.15)', padding: '8px 12px', borderRadius: 10 }}>
                Trap: {wf.commonTrap}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ClosingLabScene: React.FC<{ module: AcademyDayModule }> = ({ module }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #027D9B 0%, #0A1C37 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 80,
        textAlign: 'center',
        opacity
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 800, color: '#BAE6FD', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}>
        Next Step • 5 Hours Practical Sandbox
      </div>
      <h2 style={{ fontSize: 48, fontWeight: 900, maxWidth: 960, lineHeight: 1.15, marginBottom: 24 }}>
        {module.simulatorTitle}
      </h2>
      <div
        style={{
          backgroundColor: '#ffffff',
          color: '#0A1C37',
          padding: '16px 36px',
          borderRadius: 16,
          fontSize: 22,
          fontWeight: 900
        }}
      >
        Switch to Tab 2 ("Hands-On Simulator") &amp; Clear Pre-Scrutiny &rarr;
      </div>
    </AbsoluteFill>
  );
};
