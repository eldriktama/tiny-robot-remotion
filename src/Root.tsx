import React from 'react';
import {Composition} from 'remotion';
import {DimensiKecilEpisode01} from './DimensiKecilEpisode01';
import {GrassEaterRobot} from './GrassEaterRobot';

export const Root: React.FC = () => (
  <>
    <Composition id="DimensiKecilEpisode01" component={DimensiKecilEpisode01} durationInFrames={3580} fps={30} width={1080} height={1920}/>
    <Composition id="GrassEaterRobot" component={GrassEaterRobot} durationInFrames={900} fps={30} width={1080} height={1920}/>
  </>
);
