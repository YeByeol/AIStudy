/* What goes into three.min.js (three.js 0.186.0, MIT, see three.LICENSE.txt). No page loads this file.
   The bundle is a classic script because module scripts do not run when a page is opened as a file.
   To rebuild: npm install three@0.186.0 esbuild@0.28.2 in a scratch folder, copy this file there, then
   npx esbuild three.entry.js --bundle --minify --format=iife --global-name=THREE --target=es2020 --legal-comments=eof --outfile=three.min.js */
export { WebGLRenderer, WebGLRenderTarget, Scene, PerspectiveCamera, Fog, OrthographicCamera, Group, Object3D, Mesh, InstancedMesh, LineSegments, Points,
  BufferGeometry, BufferAttribute, Float32BufferAttribute, BoxGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, CapsuleGeometry, TorusGeometry, PlaneGeometry, CircleGeometry, IcosahedronGeometry, LatheGeometry, TubeGeometry, RingGeometry,
  CatmullRomCurve3, QuadraticBezierCurve3, Vector2, Vector3, Vector4, Color, Matrix4, Quaternion, Euler, Plane,
  MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, ShaderMaterial, LineBasicMaterial, PointsMaterial,
  DirectionalLight, HemisphereLight, PointLight, SpotLight, AmbientLight, PMREMGenerator, CanvasTexture, DepthTexture, DataTexture,
  HalfFloatType, UnsignedIntType, FloatType, DepthFormat, RGBAFormat, NearestFilter, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, SRGBColorSpace, NoColorSpace, LinearSRGBColorSpace,
  ACESFilmicToneMapping, AgXToneMapping, NeutralToneMapping, NoToneMapping, PCFShadowMap, VSMShadowMap, BackSide, DoubleSide, FrontSide, AdditiveBlending, NormalBlending, MathUtils, UniformsLib, UniformsUtils, ShaderChunk, REVISION } from 'three';
export { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
