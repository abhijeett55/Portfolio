import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import glsl from 'vite-plugin-glsl';

// export default defineConfig({
//   base: '/',
//   plugins: [
//     glsl({
//       include: [
//         '**/*.glsl',
//         '**/*.wgsl',
//         '**/*.vert',
//         '**/*.frag',
//         '**/*.vs',
//         '**/*.fs',
//       ],
//       watch: true,
//     }),
//     react({
//       include: /\.[jt]sx?$/,
//     }),
//   ],
//   build: {
//     chunkSizeWarningLimit: 1500,
//   },
// });


export default defineConfig({
  base: '/',
  plugins: [glsl()],
  build: {
    chunkSizeWarningLimit: 1500,
  },
});