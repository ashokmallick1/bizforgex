import React from 'react';
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { AcademyDayModule } from '../data/academyData';
import type { ClientScriptPlaybook } from '../data/academyPlaybooks';

export interface ClientPlaybookVideoProps {
  module: AcademyDayModule;
  playbook: ClientScriptPlaybook;
}

export const BizforgexClientPlaybookVideo: React.FC<ClientPlaybookVideoProps> = ({
  module,
  playbook
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
      {/* Scene 1: Customer Inbound Enquiry & Qualification (0s - 6s) */}
      <Sequence from={0} durationInFrames={6 * fps} premountFor={fps}>
        <EnquiryScene module={module} playbook={playbook} />
      </Sequence>

      {/* Scene 2: Document Checklist & Defective Rejection (6s - 13s) */}
      <Sequence from={6 * fps} durationInFrames={7 * fps} premountFor={fps}>
        <DocumentsScene playbook={playbook} />
      </Sequence>

      {/* Scene 3: Payment Ask, Split & Objection Script (13s - 21s) */}
      <Sequence from={13 * fps} durationInFrames={8 * fps} premountFor={fps}>
        <PaymentScene playbook={playbook} />
      </Sequence>

      {/* Scene 4: SLA Handover Rule (21s - 24s) */}
      <Sequence from={21 * fps} durationInFrames={3 * fps} premountFor={fps}>
        <HandoverCloseScene module={module} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: 'rgba(255,255,255,0.12)'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressRatio}%`,
            backgroundColor: '#34D399'
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const EnquiryScene: React.FC<ClientPlaybookVideoProps> = ({ module, playbook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], { extrapolateRight: 'clamp' });
  const bubbleY = interpolate(frame, [0.4 * fps, 0.9 * fps], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1)
  });
  const replyOpacity = interpolate(frame, [2.2 * fps, 2.8 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        padding: '64px 76px',
        background: 'radial-gradient(circle at 20% 20%, #0F2E5A 0%, #0A1C37 70%)',
        justifyContent: 'center'
      }}
    >
      <div style={{ opacity: headerOpacity, marginBottom: 26 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#38BDF8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          STAGE 1 • DAY {module.day} CLIENT ENQUIRY &amp; FIRST RESPONSE (15-MIN SLA)
        </div>
        <h2 style={{ fontSize: 40, fontWeight: 900, marginTop: 8 }}>{playbook.serviceTag}</h2>
      </div>

      <div
        style={{
          transform: `translateY(${bubbleY}px)`,
          backgroundColor: '#1E293B',
          borderLeft: '6px solid #38BDF8',
          borderRadius: '0 20px 20px 20px',
          padding: '24px 28px',
          marginBottom: 24
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 800, color: '#7DD3FC', marginBottom: 8 }}>
          CUSTOMER INBOUND MESSAGE:
        </div>
        <div style={{ fontSize: 23, lineHeight: 1.45, color: '#F8FAFC' }}>{playbook.enquiryTrigger}</div>
      </div>

      <div
        style={{
          opacity: replyOpacity,
          backgroundColor: 'rgba(16, 185, 129, 0.14)',
          border: '2px solid #34D399',
          borderRadius: 20,
          padding: '24px 28px'
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 800, color: '#6EE7B7', marginBottom: 8 }}>
          GOLD-STANDARD FIRST REPLY + QUALIFICATION:
        </div>
        <div style={{ fontSize: 20, lineHeight: 1.5, color: '#ECFDF5' }}>
          {playbook.firstResponseTemplate}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const DocumentsScene: React.FC<{ playbook: ClientScriptPlaybook }> = ({ playbook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], { extrapolateRight: 'clamp' });
  const card2 = interpolate(frame, [2.4 * fps, 2.9 * fps], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', color: '#0A1C37', padding: '64px 76px', justifyContent: 'center' }}>
      <div style={{ fontSize: 16, fontWeight: 800, color: '#027D9B', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        STAGE 2 • ASKING FOR DOCUMENTS &amp; DEFECT SCREENING
      </div>
      <h2 style={{ fontSize: 38, fontWeight: 900, marginTop: 8, marginBottom: 28 }}>
        Checklist Precision Prevents 15-Day Govt Rejections
      </h2>

      <div style={{ display: 'flex', gap: 28 }}>
        <div
          style={{
            flex: 1,
            opacity: card1,
            backgroundColor: '#FFFFFF',
            border: '2px solid #CBD5E1',
            borderRadius: 20,
            padding: 26
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: '#027D9B', marginBottom: 10 }}>
            NUMBERED REQUEST TO SEND CLIENT:
          </div>
          <div style={{ fontSize: 17, lineHeight: 1.55, whiteSpace: 'pre-wrap', color: '#334155' }}>
            {playbook.documentRequestTemplate}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            opacity: card2,
            backgroundColor: '#FEF2F2',
            border: '2px solid #F87171',
            borderRadius: 20,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 900, color: '#DC2626', marginBottom: 8 }}>
              IF CLIENT SENDS DEFECTIVE UPLOAD:
            </div>
            <div style={{ fontSize: 16, color: '#991B1B', fontWeight: 700, marginBottom: 16 }}>
              "{playbook.docRejectionExample.badUpload}"
            </div>
          </div>
          <div style={{ backgroundColor: '#0A1C37', color: '#FFFFFF', padding: 18, borderRadius: 14, fontSize: 16, lineHeight: 1.5 }}>
            <strong style={{ color: '#34D399' }}>Polite Fix Reply: </strong>
            {playbook.docRejectionExample.politeFixReply}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PaymentScene: React.FC<{ playbook: ClientScriptPlaybook }> = ({ playbook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], { extrapolateRight: 'clamp' });
  const card2 = interpolate(frame, [3.0 * fps, 3.6 * fps], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A1C37', color: '#FFFFFF', padding: '64px 76px', justifyContent: 'center' }}>
      <div style={{ fontSize: 16, fontWeight: 800, color: '#34D399', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        STAGE 3 • TRANSPARENT PAYMENT ASK &amp; OBJECTION SCRIPT
      </div>
      <h2 style={{ fontSize: 38, fontWeight: 900, marginTop: 8, marginBottom: 28 }}>
        Always Collect via Corporate Payment Link + GST Invoice
      </h2>

      <div style={{ display: 'flex', gap: 28 }}>
        <div
          style={{
            flex: 1,
            opacity: card1,
            backgroundColor: '#FFFFFF',
            color: '#0A1C37',
            borderRadius: 20,
            padding: 28
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: '#059669', marginBottom: 10 }}>
            PAYMENT SPLIT REQUEST TO SEND:
          </div>
          <div style={{ fontSize: 17, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
            {playbook.paymentAskTemplate}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            opacity: card2,
            backgroundColor: 'rgba(245, 158, 11, 0.14)',
            border: '2px solid #F59E0B',
            borderRadius: 20,
            padding: 28
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 900, color: '#FCD34D', marginBottom: 10 }}>
            HANDLING FEE / POST-DELIVERY OBJECTIONS:
          </div>
          <div style={{ fontSize: 18, lineHeight: 1.55, color: '#FEF3C7' }}>
            {playbook.paymentObjectionHandling}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const HandoverCloseScene: React.FC<{ module: AcademyDayModule }> = ({ module }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, 0.5 * fps], [0.95, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#064E3B',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 72,
        textAlign: 'center',
        transform: `scale(${scale})`
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 800, color: '#6EE7B7', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {module.code} • PRACTICE LIVE
      </div>
      <h2 style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', marginTop: 14, maxWidth: 920 }}>
        Copy Scripts Inside Client Playbook Tab or Ask Employee SOP Copilot
      </h2>
      <div style={{ fontSize: 22, color: '#A7F3D0', marginTop: 18 }}>
        Complete the Day {module.day} Simulator Lab &amp; Exercise to Unlock Live Delivery
      </div>
    </AbsoluteFill>
  );
};
