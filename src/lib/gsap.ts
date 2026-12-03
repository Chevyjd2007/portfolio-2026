import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';

gsap.registerPlugin(useGSAP, ScrollTrigger, Draggable, InertiaPlugin);

export { gsap, useGSAP, ScrollTrigger, Draggable, InertiaPlugin };

