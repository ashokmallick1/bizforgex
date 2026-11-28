import { Player } from '@remotion/player';
import { BizforgexLessonVideo } from '../../remotion/BizforgexLessonVideo';
import { BizforgexClientPlaybookVideo } from '../../remotion/BizforgexClientPlaybookVideo';
import type { AcademyDayModule } from '../../data/academyData';
import type { ClientScriptPlaybook } from '../../data/academyPlaybooks';

interface AcademyRemotionPlayerProps {
  mode: 'sop' | 'client';
  module: AcademyDayModule;
  playbook: ClientScriptPlaybook;
}

export const AcademyRemotionPlayer = ({ mode, module, playbook }: AcademyRemotionPlayerProps) => {
  if (mode === 'client') {
    return (
      <Player
        key={`client-${module.day}`}
        component={BizforgexClientPlaybookVideo}
        inputProps={{ module, playbook }}
        durationInFrames={720}
        compositionWidth={1280}
        compositionHeight={720}
        fps={30}
        controls
        style={{ width: '100%', aspectRatio: '16 / 9' }}
      />
    );
  }

  return (
    <Player
      key={`sop-${module.day}`}
      component={BizforgexLessonVideo}
      inputProps={{ module }}
      durationInFrames={720}
      compositionWidth={1280}
      compositionHeight={720}
      fps={30}
      controls
      style={{ width: '100%', aspectRatio: '16 / 9' }}
    />
  );
};
