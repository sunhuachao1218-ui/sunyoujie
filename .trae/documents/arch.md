## 1. Architecture Design

```mermaid
graph TD
    A[Frontend React] --> B[Zustand State Management]
    B --> C[LocalStorage]
    A --> D[React Router]
```

## 2. Technology Description

- **Frontend**: React@18 + TypeScript + Vite + Tailwind CSS
- **初始化工具**: vite-init
- **状态管理**: Zustand
- **数据存储**: LocalStorage（无需后端服务）
- **路由**: React Router

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | 首页，展示帖子列表 |
| /create | 发布帖子页面 |
| /post/:id | 帖子详情页面 |

## 4. Data Model

### 4.1 Data Model Definition

```mermaid
erDiagram
    POST {
        string id PK "帖子ID"
        string petName "宠物名字"
        string reward "报酬"
        string location "丢失地点"
        string date "丢失日期"
        string time "丢失时间"
        string image "图片URL"
        string contact "联系方式"
        string description "详情描述"
        string createdAt "创建时间"
    }
```

### 4.2 TypeScript Types

```typescript
interface Post {
  id: string;
  petName: string;
  reward: string;
  location: string;
  date: string;
  time: string;
  image: string;
  contact: string;
  description?: string;
  createdAt: string;
}
```
