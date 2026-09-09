import { redirect } from 'next/navigation';
import { routing } from '@/i18n/routing';

// 静态导出时，`/` 需显式指向默认语言（es）。
// 非静态部署时，中间件会拦截 `/` 并按默认语言处理。
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}
