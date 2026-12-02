import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setChromiumOpenGlRenderer('swangle'); // software GL: works on GPU-less cloud boxes
Config.setConcurrency(4);
Config.setOverwriteOutput(true);
