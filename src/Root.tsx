import React from 'react';
import {Composition} from 'remotion';
import {TinyRobotEarth} from './TinyRobotEarth';

export const Root: React.FC = () => (
  <Composition id="TinyRobotEarth" component={TinyRobotEarth} durationInFrames={300} fps={30} width={1080} height={1920}/>
);