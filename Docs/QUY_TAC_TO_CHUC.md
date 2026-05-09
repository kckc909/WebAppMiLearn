# QUY TẮC TỔ CHỨC CODE FRONTEND - WEBSITE CHO DỰ ÁN WEBAPP E-LEARNING



Luôn phải đảm bảo hệ thống có thể chạy được và tuân theo quy tắc sau để tổ chức code khoa học:

## 1. CÁU TRÚC THU MUC TÓNG QUAN
```
website/
|-- api/                    # API clients
|-- components/             # Components dùng chung toàn hê thong
|   |-- course/            # Course-related components
|   |-- data_screen/       # Data display components (DataTable, StatCard, etc.)
|   |-- icons/             # Icon components
|   |-- modals/            # Modal dialogs
|   |-- routing/           # Routing components (ProtectedRoute, etc.)
|   `-- ui/                # UI components (Button, Input, etc.)
|-- contexts/               # React Context providers
|-- hooks/                  # Custom hooks
|-- pages/                  # Các phân hê (modules)
|-- types/                  # TypeScript type definitions
|-- utils/                  # Utility functions
`-- ...
```

## 2. CÁU TRÚC PHÂN HÊ (Pages)
```
pages/
|-- Student/                # Phân hệ học viên
|   |-- StudentLayout.tsx  # Layout chung của phân hệ
|   |-- StudentRoutes.tsx  # Routing của phân hệ
|   |-- StudentHeader.tsx  # Header riêng của phân hệ
|   |-- StudentSidebar.tsx # Sidebar riêng của phân hệ
|   |-- components/        # Components dùng chung trong phân hệ
|   |   |-- StudentCard.tsx
|   |   `-- CourseList.tsx
|   |-- HomePage/           # Site 1
|   |   |-- index.tsx       # Trang chính của site
|   |   |-- components/    # Components riêng của site
|   |   |   |-- Hero.tsx
|   |   |   `-- Stats.tsx
|   |   `-- Detail.tsx     # SubPage/Section
|   |-- Courses/            # Site 2
|   |   |-- index.tsx
|   |   |-- components/
|   |   |   |-- Filter.tsx
|   |   |   `-- CourseCard.tsx
|   |   `-- CourseDetail.tsx
|-- Admin/                  # Phân hệ quản trị viên
|   |-- AdminLayout.tsx
|   |-- AdminRoutes.tsx
|   |-- AdminHeader.tsx
|   |-- AdminSidebar.tsx
|   |-- components/
|   |-- Dashboard/
|   |   |-- index.tsx
|   |   `-- components/
|   |       |-- Overview.tsx
|   |       `-- Metrics.tsx
|-- Instructor/             # Phân hệ giảng viên
`-- SuperAdmin/             # Phân hệ super admin
    |-- SuperAdminLayout.tsx
    |-- SuperAdminRoutes.tsx
    |-- SuperAdminHeader.tsx
    |-- SuperAdminSidebar.tsx
    |-- components/
    `-- Dashboard/
        |-- index.tsx
        `-- components/
            |-- SystemStats.tsx
            `-- ActivityLog.tsx
```

## 3. QUY TAC DAT TEN VA VI TRI

### 3.1. Pages & Sites
- **Phân hê:** PascalCase (`Student`, `Admin`, `Instructor`)
- **Site:** PascalCase (`HomePage`, `CoursesManagement`, `Dashboard`)
- **File chính:** `index.tsx`
- **Layout:** `[PhânHê]Layout.tsx` (`StudentLayout.tsx`)
- **Routes:** `[PhânHê]Routes.tsx` (`StudentRoutes.tsx`)

### 3.2. Components
- **Component chung toàn hệ thống:** `components/` (đuôi .tsx)
- **Component trong phân hệ:** `pages/[PhânHê]/components/` (đuôi .tsx)
- **Component trong site:** `pages/[PhânHê]/[Site]/components/` (đuôi .tsx)
- **Tên file:** PascalCase + .tsx
- **SubPage/Section:** `pages/[PhânHê]/[Site]/[SubPage].tsx`

### 3.3. API & Hooks
- **API:** `api/[module].api.ts` (`auth.api.ts`, `courses.api.ts`)
- **API Index:** `api/index.ts` (export tat ca)
- **Hooks:** `hooks/use[Feature].ts` (`useAuth.ts`, `useCourses.ts`)
- **Hook Index:** `hooks/index.ts` (export tat ca)

## 4. QUY TAC IMPORT

### 4.1. Import API
```typescript
// DUNG - Import tu index.ts
import { authApi, coursesApi } from '../../api';

// SAI - Import tu file cu the (tru khi can chi 1 module)
import { authApi } from '../../api/auth.api';
```

### 4.2. Import Hooks
```typescript
// DUNG - Import tu index.ts
import { useAuth, useCourses } from '../../hooks';

// SAI - Import tu file cu the
import { useAuth } from '../../hooks/useAuth';
```

### 4.3. Import Components
```typescript
// Component chung toàn hệ thống - từ subfolder tương ứng
import CourseCard from '../../components/course/CourseCard';
import DataTable from '../../components/data_screen/DataTable';
import CertificateDialog from '../../components/modals/CertificateDialog';
import ProtectedRoute from '../../components/routing/ProtectedRoute';
import SidebarLink from '../../components/ui/SidebarLink';

// Component trong phân hệ
import Profile from '../components/Profile';
import Settings from '../components/Settings';

// Component trong site
import Hero from './components/Hero';
import Stats from './components/Stats';
import Detail from './Detail';
```

## 5. QUY TAC EXPORT

### 5.1. API Structure
```typescript
// api/index.ts
export { authApi } from './auth.api';
export { coursesApi } from './courses.api';
export type { ApiResponse } from './auth.api';
```

### 5.2. Hook Structure
```typescript
// hooks/index.ts
export { useAuth } from './useAuth';
export { useCourses, useMyCourses } from './useCourses';
```

## 6. CAU TRUC FILE COMPONENT

### 6.1. Component Site
```typescript
// pages/Student/HomePage/index.tsx
import Hero from './components/Hero';
import Stats from './components/Stats';
import Detail from './Detail';
import Profile from '../components/Profile';
import CourseCard from '../../components/CourseCard';

export const HomePage: React.FC = () => {
  // Component logic
};
```

### 6.2. Component trong Site
```typescript
// pages/Student/HomePage/components/Hero.tsx
export const Hero: React.FC<Props> = ({ prop }) => {
  // Component logic
};
```

### 6.3. SubPage trong Site
```typescript
// pages/Student/HomePage/Detail.tsx
export const Detail: React.FC<Props> = ({ prop }) => {
  // SubPage logic
};
```

## 7. QUY TAC DAC BIET

### 7.1. Routing
- Môi phân hê có file Routes riêng
- Import routes vào `App.tsx`
- Sû dung lazy loading cho performance

### 7.2. State Management
- Sû dung Context cho state toàn cuc
- Sû dung local state cho component riêng
- API calls thông qua hooks

### 7.3. Styling & Design System
- Sử dụng Tailwind CSS classes
- Component nhận props cho custom styling
- Tránh inline styles
- Sử dụng design tokens cho consistency
- Responsive design với mobile-first approach
- Dark mode support khi cần thiết

#### Design System Guidelines
```typescript
// Color tokens (ví dụ)
const colors = {
  primary: '#3B82F6',
  secondary: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  neutral: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    // ...
  }
};

// Spacing tokens
const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem'
};

// Typography tokens
const typography = {
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem'
  }
};
```

#### Component Styling Rules
```typescript
// ✅ GOOD - Sử dụng Tailwind classes với props
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md',
  children 
}) => {
  const baseClasses = 'rounded-lg font-medium transition-colors';
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  };
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}>
      {children}
    </button>
  );
};

// ❌ BAD - Inline styles
const BadButton = () => (
  <button style={{ backgroundColor: '#3B82F6', padding: '8px 16px' }}>
    Click me
  </button>
);
```

## 8. MIGRATION PATH

### 8.1. Chuyên tu Simple API
1. Tao các file API module riêng
2. Tao file `api/index.ts`
3. Cây nhât imports trong các component
4. Xóa file `api/simple.ts`

### 8.2. Tao Missing Hooks
1. Tao file `hooks/useApi.ts` vôi các hook co ban
2. Tao các hook chuyên biêt (`useCourses`, `useAuth`, etc.)
3. Tao file `hooks/index.ts`
4. Cây nhât imports

### 8.3. Tổ chức lại Components thành folder structure
1. Tạo folder `components/` trong từng site/phân hệ
2. Di chuyển components vào folder tương ứng
3. Đổi tên file về chuẩn .tsx
4. Cập nhật các import path
5. Xóa các folder cũ không còn cần thiết

## 9. CODE STANDARDS

### 9.1. TypeScript
- Sû dung strict mode
- Dinh nghia types cho tat ca props
- Export types khi dùng chung

### 9.2. Error Handling
- Sû dung ErrorBoundary
- Hiên thi user-friendly error messages
- Log errors cho debugging

### 9.3. Performance
- Sử dụng React.memo khi cần tránh re-render không cần thiết
- Lazy loading cho routes với React.lazy()
- Code splitting theo route với dynamic imports
- Optimistic updates cho UX tốt hơn
- Image optimization với next/image hoặc lazy loading
- Bundle size monitoring với webpack-bundle-analyzer
- Virtual scrolling cho danh sách lớn

## 10. TESTING

### 10.1. Unit Tests
- Sử dụng React Testing Library cho component tests
- Test user behavior, không test implementation details
- Mock API calls với MSW hoặc jest.mock
- Coverage target: 80% cho critical paths

```typescript
// Example component test
import { render, screen, fireEvent } from '@testing-library/react';
import { CourseCard } from './CourseCard';

describe('CourseCard', () => {
  it('renders course title', () => {
    render(<CourseCard course={{ title: 'Test Course' }} />);
    expect(screen.getByText('Test Course')).toBeInTheDocument();
  });
});
```

### 10.2. E2E Tests
- Sử dụng Playwright cho E2E tests
- Test critical user flows: login, enrollment, course creation
- Test cross-browser compatibility
- Run E2E tests trong CI/CD pipeline

### 10.3. Testing Rules
- Mỗi component mới phải có unit test
- Critical flows phải có E2E test
- Tests phải chạy nhanh (< 5s cho unit tests)
- Tests phải be deterministic (no random data)

## 11. ACCESSIBILITY (A11Y)

### 11.1. WCAG Compliance
- Target: WCAG 2.1 Level AA
- Semantic HTML elements
- Keyboard navigation support
- ARIA labels cho interactive elements
- Color contrast ratio >= 4.5:1

### 11.2. Testing Accessibility
- Sử dụng axe DevTools cho automated testing
- Manual testing với screen readers (NVDA, JAWS)
- Keyboard-only navigation testing

### 11.3. Implementation Rules
```typescript
// ✅ GOOD - Semantic button with aria-label
<button aria-label="Close modal" onClick={onClose}>
  <CloseIcon />
</button>

// ❌ BAD - Div acting as button
<div onClick={onClose}>
  <CloseIcon />
</div>
```

## 12. INTERNATIONALIZATION (i18n)

### 12.1. Setup
- Sử dụng react-i18next cho i18n
- Translation files trong `locales/` folder
- Support languages: Vietnamese (default), English

### 12.2. Implementation
```typescript
// Translation file: locales/vi/common.json
{
  "login": "Đăng nhập",
  "logout": "Đăng xuất"
}

// Component usage
import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
<button>{t('login')}</button>
```

### 12.3. Rules
- Không hardcode text trong components
- Dates, numbers, currency phải localized
- RTL support cho languages cần thiết (Arabic, Hebrew)

## 13. PERFORMANCE OPTIMIZATION

### 13.1. Code Splitting
```typescript
// Route-based code splitting
const Dashboard = React.lazy(() => import('./pages/Admin/Dashboard'));

// Component-based code splitting
const HeavyChart = React.lazy(() => import('./components/HeavyChart'));
```

### 13.2. Bundle Optimization
- Tree-shaking unused code
- Minimize bundle size (< 500KB initial)
- Use CDN cho heavy libraries (React, ReactDOM)
- Enable compression (gzip/brotli)

### 13.3. Rendering Optimization
```typescript
// React.memo cho pure components
const ExpensiveComponent = React.memo(({ data }) => {
  // Component logic
});

// useMemo cho expensive calculations
const sortedData = useMemo(() => {
  return data.sort((a, b) => a.value - b.value);
}, [data]);

// useCallback cho event handlers
const handleClick = useCallback(() => {
  // Handler logic
}, [dependency]);
```

## 14. PAGE TEMPLATES

### 14.1. Basic Page Template (Simple CRUD)

```typescript
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { coursesApi } from '../../api';

interface PageData {
  id: number;
  name: string;
}

export const YourPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<PageData[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await coursesApi.getAll();
      if (response.success) setData(response.data);
      else setError(response.error);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Your Page Title</h1>
      {error && <div className="text-red-500">{error}</div>}
      <div className="grid gap-4">
        {data.map((item) => (
          <div key={item.id} className="border p-4 rounded">
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
};
```

### 14.2. Advanced Page Template (With Validation, Modal, etc.)

Use the detailed template from section 10.1 for complex pages with:
- Form validation
- Modal dialogs
- Advanced filtering
- Real-time updates
- Complex state management

### 14.3. Usage Guidelines
1. **Simple pages**: Use Basic Template (section 14.1)
2. **Complex pages**: Use Advanced Template (section 14.2)
3. Copy template to new page file
4. Rename `YourPage` to appropriate page name
5. Adjust types according to requirements
6. Replace API calls with actual endpoints
7. Customize UI according to design
8. Test and verify logic
9. Add unit tests for critical functions
10. Test accessibility with keyboard navigation

---

**MUC TIEU:** Tao ra môt câu trúc nhât quán, dê maintain và scale cho dû án e-learning platform.

**NOTE:** Quy tắc này sẽ được cập nhật khi có thêm yêu cầu mới hoặc best practices mới.

**UPDATE:** Sử dụng folder structure chuẩn với `components/` folder thay vì extension đặc biệt. Giữ cấu trúc folder rõ ràng và dễ quản lý theo chuẩn React community.
