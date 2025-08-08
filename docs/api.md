# wgpu-matrix API 文档

wgpu-matrix 是一个专为 WebGPU 设计的高性能 3D 数学库，提供了矩阵、向量和四元数等数学操作的简洁 API。下面是详细的 API 参考，包括函数含义、几何意义和应用场景。

## 目录

- [mat4](#mat4)
- [vec3](#vec3)
- [quat](#quat)
- [mat3](#mat3)
- [vec2](#vec2)
- [vec4](#vec4)
- [类型变体](#类型变体)

## mat4

4x4 矩阵操作，适用于 WebGPU 的坐标变换。

### 创建矩阵

#### `mat4.create()`
- **含义**：创建一个新的 4x4 矩阵，初始值未定义。
- **应用场景**：作为矩阵操作的起点，通常与其他函数结合使用。

```javascript
import { mat4 } from 'wgpu-matrix';
const m = mat4.create();
```

#### `mat4.identity(dst?)`
- **含义**：创建单位矩阵（主对角线为1，其余为0的矩阵）。
- **几何意义**：单位矩阵表示无变换，乘以任何矩阵都不会改变其值。
- **应用场景**：作为变换矩阵的初始状态，或用于重置变换。

```javascript
const m = mat4.identity();
// 或者使用已有的矩阵
const existingMat = mat4.create();
mat4.identity(existingMat);
```

#### `mat4.translation(v, dst?)`
- **含义**：创建平移矩阵。
- **几何意义**：表示将点沿向量 v 的方向移动。
- **应用场景**：物体定位、相机移动、场景布局。

```javascript
const translation = mat4.translation([1, 2, 3]);
// 结果是一个将点沿 x 轴移动 1，y 轴移动 2，z 轴移动 3 的矩阵
```

#### `mat4.rotationX(angleInRadians, dst?)`
- **含义**：创建绕 X 轴旋转的矩阵。
- **几何意义**：表示绕 X 轴的旋转变换。
- **应用场景**：3D模型旋转、视角调整、动画效果。

```javascript
const rotation = mat4.rotationX(Math.PI / 2); // 90 度
```

#### `mat4.rotationY(angleInRadians, dst?)`
- **含义**：创建绕 Y 轴旋转的矩阵。
- **几何意义**：表示绕 Y 轴的旋转变换。
- **应用场景**：3D模型旋转、视角调整、动画效果。

```javascript
const rotation = mat4.rotationY(Math.PI / 2);
```

#### `mat4.rotationZ(angleInRadians, dst?)`
- **含义**：创建绕 Z 轴旋转的矩阵。
- **几何意义**：表示绕 Z 轴的旋转变换。
- **应用场景**：3D模型旋转、视角调整、动画效果。

```javascript
const rotation = mat4.rotationZ(Math.PI / 2);
```

#### `mat4.rotation(axis, angleInRadians, dst?)`
- **含义**：创建绕任意轴旋转的矩阵。
- **几何意义**：表示绕空间中任意一条直线的旋转。
- **应用场景**：复杂的3D物体旋转、相机轨道运动。

```javascript
const axis = [1, 1, 1];
const rotation = mat4.rotation(axis, Math.PI / 2);
```

#### `mat4.scaling(v, dst?)`
- **含义**：创建缩放矩阵，沿各轴独立缩放。
- **几何意义**：改变物体在空间中的大小比例。
- **应用场景**：模型缩放、视图调整、分辨率适配。

```javascript
const scale = mat4.scaling([2, 2, 2]); // 沿所有轴缩放 2 倍
```

#### `mat4.uniformScaling(s, dst?)`
- **含义**：创建 uniform 缩放矩阵（所有轴缩放相同倍数）。
- **几何意义**：均匀改变物体在空间中的大小。
- **应用场景**：模型等比例缩放、视图调整。

```javascript
const scale = mat4.uniformScaling(2);
```

#### `mat4.perspective(fieldOfViewYInRadians, aspect, zNear, zFar, dst?)`
- **含义**：创建透视投影矩阵。
- **几何意义**：模拟人眼观察世界的方式，近处物体大，远处物体小。
- **应用场景**：3D游戏和应用中的主要投影方式。
- **注意**：WebGPU 的 Z 范围是 0 到 1。

```javascript
const fov = 60 * Math.PI / 180;
const aspect = width / height;
const near = 0.1;
const far = 1000;
const proj = mat4.perspective(fov, aspect, near, far);
```

#### `mat4.ortho(left, right, bottom, top, near, far, dst?)`
- **含义**：创建正交投影矩阵。
- **几何意义**：物体大小不随距离变化，保持平行关系。
- **应用场景**：2D渲染、工程绘图、UI元素显示。

```javascript
const left = -1;
const right = 1;
const bottom = -1;
const top = 1;
const near = 0.1;
const far = 1000;
const proj = mat4.ortho(left, right, bottom, top, near, far);
```

#### `mat4.frustum(left, right, bottom, top, near, far, dst?)`
- **含义**：创建视锥投影矩阵。
- **几何意义**：定义一个棱台形视体，裁剪掉视体外的物体。
- **应用场景**：自定义投影、非对称视锥（如VR应用）。

```javascript
const left = -1;
const right = 1;
const bottom = -1;
const top = 1;
const near = 0.1;
const far = 1000;
const proj = mat4.frustum(left, right, bottom, top, near, far);
```

#### `mat4.aim(position, target, up, dst?)`
- **含义**：创建一个定向矩阵，用于将物体朝向目标方向。
- **几何意义**：计算从位置指向目标的变换矩阵。
- **应用场景**：角色朝向、物体瞄准、相机聚焦。

```javascript
const position = [0, 0, 0];
const target = [1, 0, 0];
const up = [0, 1, 0];
const orientation = mat4.aim(position, target, up);
```

#### `mat4.lookAt(eye, target, up, dst?)`
- **含义**：创建视图矩阵，模拟相机观察。
- **几何意义**：计算相机从eye位置看向target的视图变换。
- **应用场景**：3D场景中的相机控制。

```javascript
const eye = [3, 5, 10];
const target = [0, 4, 0];
const up = [0, 1, 0];
const view = mat4.lookAt(eye, target, up);
```

### 矩阵操作

#### `mat4.mul(a, b, dst?)`
- **含义**：矩阵乘法，计算 a * b。
- **数学意义**：组合两个变换，先应用b变换，再应用a变换。
- **应用场景**：组合多个变换（如先旋转再平移）。

```javascript
const m1 = mat4.rotationX(Math.PI / 2);
const m2 = mat4.translation([1, 0, 0]);
const result = mat4.mul(m1, m2);
```

#### `mat4.translate(m, v, dst?)`
- **含义**：在现有矩阵上应用平移变换。
- **应用场景**：逐步构建复杂变换、动画关键帧插值。

```javascript
const m = mat4.identity();
const translated = mat4.translate(m, [1, 2, 3]);
```

#### `mat4.rotateX(m, angleInRadians, dst?)`
- **含义**：在现有矩阵上应用绕X轴旋转变换。
- **应用场景**：逐步构建复杂变换、动画关键帧插值。

```javascript
const m = mat4.identity();
const rotated = mat4.rotateX(m, Math.PI / 2);
```

#### `mat4.rotateY(m, angleInRadians, dst?)`
- **含义**：在现有矩阵上应用绕Y轴旋转变换。
- **应用场景**：逐步构建复杂变换、动画关键帧插值。

```javascript
const m = mat4.identity();
const rotated = mat4.rotateY(m, Math.PI / 2);
```

#### `mat4.rotateZ(m, angleInRadians, dst?)`
- **含义**：在现有矩阵上应用绕Z轴旋转变换。
- **应用场景**：逐步构建复杂变换、动画关键帧插值。

```javascript
const m = mat4.identity();
const rotated = mat4.rotateZ(m, Math.PI / 2);
```

#### `mat4.scale(m, v, dst?)`
- **含义**：在现有矩阵上应用缩放变换。
- **应用场景**：逐步构建复杂变换、动画关键帧插值。

```javascript
const m = mat4.identity();
const scaled = mat4.scale(m, [2, 2, 2]);
```

#### `mat4.inverse(m, dst?)`
- **含义**：计算矩阵的逆。对于非奇异矩阵（行列式不为零的矩阵），其逆矩阵与原矩阵相乘会得到单位矩阵。
- **数学意义**：如果矩阵 M 表示一个变换，那么其逆矩阵 M⁻¹ 表示相反的变换。例如，如果 M 是平移矩阵，那么 M⁻¹ 是反向平移矩阵。
- **几何意义**：在3D空间中，逆矩阵常用于撤销变换、计算相机变换、处理法线向量变换等场景。
- **注意事项**：
  - 奇异矩阵（行列式为零）没有逆矩阵，尝试计算会导致错误
  - 数值稳定性问题：某些矩阵可能由于浮点数精度问题导致逆矩阵计算不准确
  - 对于特殊类型的矩阵（如正交矩阵），存在更高效的逆矩阵计算方法
- **应用场景**：撤销变换、相机变换计算、法线向量变换。

```javascript
// 对平移矩阵求逆
const translateMat = mat4.translation([1, 2, 3]);
const invTranslate = mat4.inverse(translateMat); // 会得到平移[-1, -2, -3]的矩阵

// 对复合变换矩阵求逆
const rotation = mat4.rotationY(Math.PI / 2);
const translation = mat4.translation([5, 0, 0]);
const transform = mat4.mul(translation, rotation); // 先旋转后平移
const invTransform = mat4.inverse(transform); // 逆变换：先反向平移，后反向旋转

// 使用逆矩阵撤销变换
const point = [1, 2, 3];
const transformedPoint = mat4.transformPoint(transform, point);
const originalPoint = mat4.transformPoint(invTransform, transformedPoint); // 应该等于原始点
```

**提示**：对于正交矩阵（如纯旋转矩阵），其逆矩阵等于其转置矩阵，可以使用`mat4.transpose()`获得，计算效率更高。

#### `mat4.transpose(m, dst?)`
- **含义**：矩阵转置（行列互换）。
- **应用场景**：正交矩阵的逆变换、法线矩阵计算、数学运算优化。

```javascript
const m = mat4.identity();
const transposed = mat4.transpose(m);
```

#### `mat4.determinant(m)`
- **含义**：计算矩阵的行列式。
- **数学意义**：表示矩阵对空间的缩放因子，也用于判断矩阵是否可逆。
- **应用场景**：判断矩阵奇异性、体积计算、物理模拟。

```javascript
const m = mat4.identity();
const det = mat4.determinant(m); // 1
```

## vec3

3D 向量操作，用于表示空间中的点、方向或颜色。

### 创建向量

#### `vec3.create(x?, y?, z?)`
- **含义**：创建新的 3D 向量。
- **应用场景**：表示点、方向、速度、力等物理量。

```javascript
import { vec3 } from 'wgpu-matrix';
const v = vec3.create(1, 2, 3);
```

#### `vec3.fromValues(x?, y?, z?)`
- **含义**：从值创建 3D 向量。
- **应用场景**：表示点、方向、速度、力等物理量。

```javascript
const v = vec3.fromValues(1, 2, 3);
```

#### `vec3.zero(dst?)`
- **含义**：创建零向量。
- **应用场景**：初始化、重置向量值、作为累加器起点。

```javascript
const v = vec3.zero();
```

### 向量操作

#### `vec3.add(a, b, dst?)`
- **含义**：向量加法。
- **几何意义**：向量加法表示位移合成。
- **应用场景**：位置计算、速度合成、力的叠加。

```javascript
const a = vec3.create(1, 2, 3);
const b = vec3.create(4, 5, 6);
const sum = vec3.add(a, b); // [5, 7, 9]
```

#### `vec3.sub(a, b, dst?)`
- **含义**：向量减法。
- **几何意义**：向量减法表示相对方向。
- **应用场景**：位置计算、速度合成、力的叠加。

```javascript
const a = vec3.create(5, 7, 9);
const b = vec3.create(1, 2, 3);
const diff = vec3.sub(a, b); // [4, 5, 6]
```

#### `vec3.mul(a, b, dst?)`
- **含义**：向量乘法（分量相乘）。
- **应用场景**：向量缩放、比例调整、颜色混合。

```javascript
const a = vec3.create(1, 2, 3);
const b = vec3.create(2, 3, 4);
const product = vec3.mul(a, b); // [2, 6, 12]
```

#### `vec3.scale(v, k, dst?)`
- **含义**：向量缩放。
- **应用场景**：向量缩放、比例调整。

```javascript
const v = vec3.create(1, 2, 3);
const scaled = vec3.scale(v, 2); // [2, 4, 6]
```

#### `vec3.dot(a, b)`
- **含义**：向量点积。
- **数学意义**：等于|a||b|cosθ，其中θ是两向量的夹角。
- **应用场景**：计算夹角、投影、光照计算（Lambert模型）。

```javascript
const a = vec3.create(1, 2, 3);
const b = vec3.create(4, 5, 6);
const dot = vec3.dot(a, b); // 32
```

#### `vec3.cross(a, b, dst?)`
- **含义**：向量叉积。
- **几何意义**：结果向量垂直于a和b，模长等于|a||b|sinθ。
- **应用场景**：计算法向量、判断转向、构建坐标系。

```javascript
const a = vec3.create(1, 0, 0);
const b = vec3.create(0, 1, 0);
const cross = vec3.cross(a, b); // [0, 0, 1]
```

#### `vec3.length(v)`
- **含义**：计算向量长度。
- **应用场景**：距离计算、向量标准化。

```javascript
const v = vec3.create(3, 4, 0);
const len = vec3.length(v); // 5
```

#### `vec3.normalize(v, dst?)`
- **含义**：向量归一化（转换为单位向量）。
- **应用场景**：方向表示、向量标准化。

```javascript
const v = vec3.create(3, 4, 0);
const normalized = vec3.normalize(v); // [0.6, 0.8, 0]
```

#### `vec3.lerp(a, b, t, dst?)`
- **含义**：线性插值。
- **几何意义**：在a和b之间按比例t插值。
- **应用场景**：动画过渡、路径规划、颜色渐变。

```javascript
const a = vec3.create(0, 0, 0);
const b = vec3.create(10, 10, 10);
const interpolated = vec3.lerp(a, b, 0.5); // [5, 5, 5]
```

#### `vec3.transformMat4(v, m, dst?)`
- **含义**：使用 4x4 矩阵变换 3D 向量（自动扩展为 4D 齐次坐标）。
- **应用场景**：物体变换、顶点变换。

```javascript
const v = vec3.create(1, 2, 3);
const m = mat4.translation([5, 10, 15]);
const transformed = vec3.transformMat4(v, m); // [6, 12, 18]
```

#### `vec3.transformMat3(v, m, dst?)`
- **含义**：使用 3x3 矩阵变换 3D 向量（通常用于法线变换）。
- **应用场景**：法线变换、向量旋转。

```javascript
const v = vec3.create(1, 0, 0);
const m = mat3.rotationX(Math.PI / 2);
const transformed = vec3.transformMat3(v, m); // [1, 0, 0]
```

#### `vec3.transformQuat(v, q, dst?)`
- **含义**：使用四元数变换 3D 向量。
- **应用场景**：物体旋转、顶点变换。

```javascript
const v = vec3.create(1, 0, 0);
const q = quat.fromAxisAngle([0, 1, 0], Math.PI / 2);
const transformed = vec3.transformQuat(v, q); // [0, 0, -1]
```

## quat

四元数操作，用于高效表示3D旋转。

### 创建四元数

#### `quat.create(x?, y?, z?, w?)`
- **含义**：创建新的四元数。
- **应用场景**：初始化旋转状态。

```javascript
import { quat } from 'wgpu-matrix';
const q = quat.create(0, 0, 0, 1); // 单位四元数
```

#### `quat.identity(dst?)`
- **含义**：创建单位四元数。
- **应用场景**：初始化旋转状态，表示无旋转。

```javascript
const q = quat.identity();
```

#### `quat.fromAxisAngle(axis, angleInRadians, dst?)`
- **含义**：从轴和角度创建四元数。
- **应用场景**：表示绕特定轴的旋转。

```javascript
const axis = [0, 1, 0];
const angle = Math.PI / 2;
const q = quat.fromAxisAngle(axis, angle);
```

#### `quat.fromEuler(xAngleInRadians, yAngleInRadians, zAngleInRadians, order, dst?)`
- **含义**：从欧拉角创建四元数。
- **应用场景**：将欧拉角旋转转换为四元数，避免万向节锁问题。

```javascript
const xRot = Math.PI / 4;
const yRot = Math.PI / 3;
const zRot = Math.PI / 6;
const q = quat.fromEuler(xRot, yRot, zRot, 'xyz');
```

### 四元数操作

#### `quat.mul(a, b, dst?)`
- **含义**：四元数乘法，表示旋转的组合。
- **应用场景**：组合多个旋转操作。

```javascript
const q1 = quat.fromAxisAngle([1, 0, 0], Math.PI / 2);
const q2 = quat.fromAxisAngle([0, 1, 0], Math.PI / 2);
const result = quat.mul(q1, q2);
```

#### `quat.inverse(q, dst?)`
- **含义**：计算四元数的逆，表示相反的旋转。
- **应用场景**：撤销旋转操作。

```javascript
const q = quat.fromAxisAngle([0, 1, 0], Math.PI / 2);
const inv = quat.inverse(q);
```

#### `quat.normalize(q, dst?)`
- **含义**：四元数归一化，保持旋转特性。
- **应用场景**：防止数值漂移，保持四元数的有效性。

```javascript
const q = quat.create(0.1, 0.2, 0.3, 0.4);
const normalized = quat.normalize(q);
```

#### `quat.slerp(a, b, t, dst?)`
- **含义**：球面线性插值，在单位球面上平滑插值。
- **应用场景**：平滑的旋转过渡动画。

```javascript
const a = quat.fromAxisAngle([0, 1, 0], 0);
const b = quat.fromAxisAngle([0, 1, 0], Math.PI);
const interpolated = quat.slerp(a, b, 0.5);
```

#### `quat.angle(q)`
- **含义**：计算四元数表示的旋转角度。
- **应用场景**：获取旋转幅度、动画控制。

```javascript
const q = quat.fromAxisAngle([0, 1, 0], Math.PI / 2);
const angle = quat.angle(q); // Math.PI / 2
```

#### `quat.dot(a, b)`
- **含义**：四元数点积，用于判断旋转的相似性。
- **应用场景**：插值优化、旋转比较。

```javascript
const a = quat.create(1, 0, 0, 0);
const b = quat.create(1, 0, 0, 0);
const dot = quat.dot(a, b); // 1
```

## mat3

3x3 矩阵操作，适用于 2D 变换和 3D 法线变换。

### 创建矩阵

#### `mat3.create()`
- **含义**：创建一个新的 3x3 矩阵。
- **应用场景**：2D变换基础、法线变换。

```javascript
import { mat3 } from 'wgpu-matrix';
const m = mat3.create();
```

#### `mat3.identity(dst?)`
- **含义**：创建单位矩阵。
- **应用场景**：2D变换基础、法线变换。

```javascript
const m = mat3.identity();
```

#### `mat3.translation(v, dst?)`
- **含义**：创建平移矩阵（2D）。
- **应用场景**：2D游戏、UI元素变换、图像处理。

```javascript
const translation = mat3.translation([1, 2]);
```

#### `mat3.rotation(angleInRadians, dst?)`
- **含义**：创建旋转矩阵（绕 Z 轴）。
- **应用场景**：2D游戏、UI元素变换、图像处理。

```javascript
const rotation = mat3.rotation(Math.PI / 2); // 90 度
```

#### `mat3.scaling(v, dst?)`
- **含义**：创建缩放矩阵（2D）。
- **应用场景**：2D游戏、UI元素变换、图像处理。

```javascript
const scale = mat3.scaling([2, 2]);
```

#### `mat3.fromMat4(m4, dst?)`
- **含义**：从 4x4 矩阵创建 3x3 矩阵（通常用于法线变换）。
- **应用场景**：从模型矩阵提取法线变换矩阵。

```javascript
const m4 = mat4.identity();
const m3 = mat3.fromMat4(m4);
```

### 矩阵操作

#### `mat3.add(a, b, dst?)`
- **含义**：矩阵加法。
- **应用场景**：矩阵运算、变换组合。

```javascript
const a = mat3.identity();
const b = mat3.translation([1, 2]);
const sum = mat3.add(a, b);
```

#### `mat3.mul(a, b, dst?)`
- **含义**：矩阵乘法。
- **应用场景**：2D变换组合、坐标转换。

```javascript
const m1 = mat3.rotation(Math.PI / 2);
const m2 = mat3.translation([1, 0]);
const result = mat3.mul(m1, m2);
```

#### `mat3.inverse(m, dst?)`
- **含义**：计算矩阵的逆。
- **应用场景**：2D变换撤销、坐标转换。

```javascript
const m = mat3.translation([1, 2]);
const inv = mat3.inverse(m);
```

#### `mat3.transpose(m, dst?)`
- **含义**：矩阵转置。
- **应用场景**：法线矩阵计算、数学运算优化。

```javascript
const m = mat3.identity();
const transposed = mat3.transpose(m);
```

#### `mat3.determinant(m)`
- **含义**：计算矩阵的行列式。
- **应用场景**：判断矩阵奇异性、面积计算。

```javascript
const m = mat3.identity();
const det = mat3.determinant(m); // 1
```

## vec2

2D 向量操作，用于表示平面中的点、方向。

### 创建向量

#### `vec2.create(x?, y?)`
- **含义**：创建新的 2D 向量。
- **应用场景**：表示2D点、方向、速度等物理量。

```javascript
import { vec2 } from 'wgpu-matrix';
const v = vec2.create(1, 2);
```

#### `vec2.fromValues(x?, y?)`
- **含义**：从值创建 2D 向量。
- **应用场景**：表示2D点、方向、速度等物理量。

```javascript
const v = vec2.fromValues(1, 2);
```

#### `vec2.zero(dst?)`
- **含义**：创建零向量。
- **应用场景**：初始化、重置向量值、作为累加器起点。

```javascript
const v = vec2.zero();
```

### 向量操作

#### `vec2.add(a, b, dst?)`
- **含义**：向量加法。
- **应用场景**：2D位置计算、速度合成。

```javascript
const a = vec2.create(1, 2);
const b = vec2.create(3, 4);
const sum = vec2.add(a, b); // [4, 6]
```

#### `vec2.sub(a, b, dst?)`
- **含义**：向量减法。
- **应用场景**：2D位置计算、速度合成。

```javascript
const a = vec2.create(5, 7);
const b = vec2.create(2, 3);
const diff = vec2.sub(a, b); // [3, 4]
```

#### `vec2.mul(a, b, dst?)`
- **含义**：向量乘法（分量相乘）。
- **应用场景**：2D向量缩放、比例调整。

```javascript
const a = vec2.create(2, 3);
const b = vec2.create(4, 5);
const product = vec2.mul(a, b); // [8, 15]
```

#### `vec2.scale(v, k, dst?)`
- **含义**：向量缩放。
- **应用场景**：2D向量缩放、比例调整。

```javascript
const v = vec2.create(1, 2);
const scaled = vec2.scale(v, 2); // [2, 4]
```

#### `vec2.dot(a, b)`
- **含义**：向量点积。
- **应用场景**：计算2D夹角、投影。

```javascript
const a = vec2.create(1, 2);
const b = vec2.create(3, 4);
const dot = vec2.dot(a, b); // 11
```

#### `vec2.length(v)`
- **含义**：计算向量长度。
- **应用场景**：2D距离计算。

```javascript
const v = vec2.create(3, 4);
const len = vec2.length(v); // 5
```

#### `vec2.normalize(v, dst?)`
- **含义**：向量归一化。
- **应用场景**：2D方向表示。

```javascript
const v = vec2.create(3, 4);
const normalized = vec2.normalize(v); // [0.6, 0.8]
```

#### `vec2.transformMat4(v, m, dst?)`
- **含义**：使用 4x4 矩阵变换 2D 向量（自动扩展为 4D 齐次坐标）。
- **应用场景**：2D顶点变换、坐标转换。

```javascript
const v = vec2.create(1, 2);
const m = mat4.translation([5, 10, 0]);
const transformed = vec2.transformMat4(v, m); // [6, 12]
```

#### `vec2.transformMat3(v, m, dst?)`
- **含义**：使用 3x3 矩阵变换 2D 向量。
- **应用场景**：2D顶点变换、坐标转换。

```javascript
const v = vec2.create(1, 2);
const m = mat3.rotation(Math.PI / 2);
const transformed = vec2.transformMat3(v, m); // [-2, 1]
```

## vec4

4D 向量操作，常用于齐次坐标和颜色表示。

### 创建向量

#### `vec4.create(x?, y?, z?, w?)`
- **含义**：创建新的 4D 向量。
- **应用场景**：表示齐次坐标、颜色（RGBA）等。

```javascript
import { vec4 } from 'wgpu-matrix';
const v = vec4.create(1, 2, 3, 1);
```

#### `vec4.fromValues(x?, y?, z?, w?)`
- **含义**：从值创建 4D 向量。
- **应用场景**：表示齐次坐标、颜色（RGBA）等。

```javascript
const v = vec4.fromValues(1, 2, 3, 1);
```

#### `vec4.zero(dst?)`
- **含义**：创建零向量。
- **应用场景**：初始化、重置向量值、作为累加器起点。

```javascript
const v = vec4.zero();
```

### 向量操作

#### `vec4.add(a, b, dst?)`
- **含义**：向量加法。
- **应用场景**：4D坐标计算、颜色混合。

```javascript
const a = vec4.create(1, 2, 3, 1);
const b = vec4.create(4, 5, 6, 1);
const sum = vec4.add(a, b); // [5, 7, 9, 2]
```

#### `vec4.sub(a, b, dst?)`
- **含义**：向量减法。
- **应用场景**：4D坐标计算、颜色混合。

```javascript
const a = vec4.create(5, 7, 9, 2);
const b = vec4.create(1, 2, 3, 1);
const diff = vec4.sub(a, b); // [4, 5, 6, 1]
```

#### `vec4.mul(a, b, dst?)`
- **含义**：向量乘法（分量相乘）。
- **应用场景**：4D向量缩放、颜色混合。

```javascript
const a = vec4.create(1, 2, 3, 4);
const b = vec4.create(2, 3, 4, 5);
const product = vec4.mul(a, b); // [2, 6, 12, 20]
```

#### `vec4.scale(v, k, dst?)`
- **含义**：向量缩放。
- **应用场景**：4D向量缩放、颜色调整。

```javascript
const v = vec4.create(1, 2, 3, 4);
const scaled = vec4.scale(v, 2); // [2, 4, 6, 8]
```

#### `vec4.dot(a, b)`
- **含义**：向量点积。
- **应用场景**：4D向量运算、相似度计算。

```javascript
const a = vec4.create(1, 2, 3, 4);
const b = vec4.create(5, 6, 7, 8);
const dot = vec4.dot(a, b); // 70
```

#### `vec4.length(v)`
- **含义**：计算向量长度。
- **应用场景**：4D距离计算。

```javascript
const v = vec4.create(1, 2, 2, 3);
const len = vec4.length(v); // 4.2426...
```

#### `vec4.normalize(v, dst?)`
- **含义**：向量归一化。
- **应用场景**：4D方向表示。

```javascript
const v = vec4.create(1, 2, 2, 3);
const normalized = vec4.normalize(v); // [0.2357, 0.4714, 0.4714, 0.7071]
```

#### `vec4.transformMat4(v, m, dst?)`
- **含义**：使用 4x4 矩阵变换向量。
- **应用场景**：齐次坐标变换、顶点变换。

```javascript
const v = vec4.create(1, 2, 3, 1);
const m = mat4.translation([5, 10, 15]);
const transformed = vec4.transformMat4(v, m); // [6, 12, 18, 1]
```

#### `vec4.ceil(v, dst?)`
- **含义**：对向量的每个分量执行向上取整操作。
- **应用场景**：颜色处理、粒子系统、物理模拟约束。

```javascript
const v = vec4.create(1.2, 2.7, 3.1, 4.9);
const result = vec4.ceil(v); // [2, 3, 4, 5]
```

#### `vec4.floor(v, dst?)`
- **含义**：对向量的每个分量执行向下取整操作。
- **应用场景**：颜色处理、粒子系统、物理模拟约束。

```javascript
const v = vec4.create(1.2, 2.7, 3.1, 4.9);
const result = vec4.floor(v); // [1, 2, 3, 4]
```

#### `vec4.round(v, dst?)`
- **含义**：对向量的每个分量执行四舍五入操作。
- **应用场景**：颜色处理、粒子系统、物理模拟约束。

```javascript
const v = vec4.create(1.2, 2.7, 3.1, 4.9);
const result = vec4.round(v); // [1, 3, 3, 5]
```

#### `vec4.clamp(v, min, max, dst?)`
- **含义**：将向量的每个分量限制在指定范围内。
- **应用场景**：颜色处理、粒子系统、物理模拟约束。

```javascript
const v = vec4.create(1.2, -0.5, 3.1, 5.2);
const min = 0;
const max = 4;
const result = vec4.clamp(v, min, max); // [1.2, 0, 3.1, 4]
```

## 类型变体

wgpu-matrix 提供了三种类型变体的函数，分别返回不同的数据类型：

### Float32Array 变体（默认）
- **含义**：返回 Float32Array 类型。
- **应用场景**：WebGPU 渲染（最佳性能）、内存效率优先的场景。

```javascript
const m = mat4.identity(); // 返回 Float32Array
const v = vec3.create();   // 返回 Float32Array
const q = quat.create();   // 返回 Float32Array
```

### Float64Array 变体（d 后缀）
- **含义**：返回 Float64Array 类型。
- **应用场景**：高精度计算、物理模拟、需要数值稳定性的场景。

```javascript
const m = mat4d.identity(); // 返回 Float64Array
const v = vec3d.create();   // 返回 Float64Array
const q = quatd.create();   // 返回 Float64Array
```

### number[] 变体（n 后缀）
- **含义**：返回 number[] 类型。
- **应用场景**：简单应用、调试、与其他库交互。

```javascript
const m = mat4n.identity(); // 返回 number[]
const v = vec3n.create();   // 返回 number[]
const q = quatn.create();   // 返回 number[]
```

所有变体的函数签名和功能完全相同，只是返回类型不同。你也可以通过传递目标参数来指定输出类型：

```javascript
const f32 = new Float32Array(16);
const m = mat4.identity(f32); // m 是 Float32Array

const arr = [];
const v = vec3.create(1, 2, 3, arr); // v 是 number[]
```