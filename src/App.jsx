import { useEffect, useRef } from 'react';
import './App.css';
import { mat4, vec3 } from 'wgpu-matrix';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MarkdownViewer from './MarkdownViewer';

function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 初始化WebGPU
    async function initWebGPU() {
      if (!navigator.gpu) {
        console.error('WebGPU not supported on this browser');
        return;
      }

      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) {
        console.error('No appropriate GPUAdapter found');
        return;
      }

      const device = await adapter.requestDevice();
      const context = canvas.getContext('webgpu');

      if (!context) {
        console.error('Failed to get WebGPU context');
        return;
      }

      const presentationFormat = navigator.gpu.getPreferredCanvasFormat();
      context.configure({
        device,
        format: presentationFormat,
      });

      // 使用wgpu-matrix进行矩阵计算
      const fov = 60 * Math.PI / 180;
      const aspect = canvas.clientWidth / canvas.clientHeight;
      const near = 0.1;
      const far = 1000;

      // 创建透视投影矩阵
      const projectionMatrix = mat4.perspective(fov, aspect, near, far);
      console.log('Projection Matrix:', projectionMatrix);

      // 创建视图矩阵
      const eye = [3, 5, 10];
      const target = [0, 0, 0];
      const up = [0, 1, 0];
      const viewMatrix = mat4.lookAt(eye, target, up);
      console.log('View Matrix:', viewMatrix);

      // 创建模型矩阵
      const modelMatrix = mat4.identity();
      const rotatedModelMatrix = mat4.rotateY(modelMatrix, Date.now() / 1000);
      console.log('Model Matrix:', rotatedModelMatrix);

      // 计算MVP矩阵
      const mvpMatrix = mat4.mul(projectionMatrix, mat4.mul(viewMatrix, rotatedModelMatrix));
      console.log('MVP Matrix:', mvpMatrix);

      // 向量运算示例
      const v1 = vec3.create(1, 2, 3);
      const v2 = vec3.create(4, 5, 6);
      const vSum = vec3.add(v1, v2);
      console.log('Vector Sum:', vSum);

      const dotProduct = vec3.dot(v1, v2);
      console.log('Dot Product:', dotProduct);

      const crossProduct = vec3.cross(v1, v2);
      console.log('Cross Product:', crossProduct);
    }

    initWebGPU();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>wgpu-matrix 学习示例</h1>
        <p>查看控制台输出以了解矩阵和向量运算结果</p>
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          style={{ border: '1px solid black', backgroundColor: '#f0f0f0' }}
        />
        <a
          className="App-link"
          href="https://github.com/greggman/wgpu-matrix"
          target="_blank"
          rel="noopener noreferrer"
        >
          wgpu-matrix GitHub
        </a>
      </header>
    </div>
  );

}

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>wgpu-matrix 学习示例</h1>
          <nav className="App-nav">
            <ul>
              <li><Link to="/">首页</Link></li>
              <li><Link to="/docs">API文档</Link></li>
              <li><Link to="/docs/api-explained">API详解</Link></li>
            </ul>
          </nav>
        </header>
        <main className="App-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/docs/:fileName" element={<MarkdownViewer />} />
            <Route path="/docs" element={<MarkdownViewer fileName="api" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
