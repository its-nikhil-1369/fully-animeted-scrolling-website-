declare module 'locomotive-scroll';
declare module 'vanta/dist/vanta.fog.min';
declare module 'vanta/dist/vanta.waves.min';
declare module 'vivus';
declare module 'aframe';

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'a-scene': any;
            'a-entity': any;
            'a-camera': any;
            'a-box': any;
            'a-sky': any;
            'a-text': any;
            'a-cylinder': any;
            'a-light': any;
            'a-assets': any;
            'a-asset-item': any;
        }
    }
}

export { };
