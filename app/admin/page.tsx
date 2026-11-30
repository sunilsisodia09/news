import { getAdminSession } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { connectDB } from "@/lib/db";
import News from "@/models/News";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "एडमिन पैनल | AP Today News 24",
  robots: { index: false, follow: false },
};

function AdminLoginScreen() {
  return (
    <div className="login-screen">
      <div className="login-layout">
        <aside className="login-showcase">
          <a href="/" className="login-brand">
            <span className="login-brand-mark">AP</span>
            <span>AP Today <b>News 24</b></span>
          </a>
          <div className="login-showcase-copy">
            <span className="login-eyebrow"><i /> SECURE NEWSROOM</span>
            <h1>आपकी खबरों की<br /><em>दुनिया यहीं से।</em></h1>
            <p>ताज़ा खबरें प्रकाशित करें, ब्रेकिंग न्यूज़ अपडेट करें और अपने न्यूज़ पोर्टल को एक ही जगह से मैनेज करें।</p>
            <div className="login-feature-list">
              <span>✓ आसान न्यूज़ मैनेजमेंट</span>
              <span>✓ फोटो और वीडियो पब्लिशिंग</span>
              <span>✓ सुरक्षित एडमिन एक्सेस</span>
            </div>
          </div>
          <div className="login-showcase-footer">
            सच के साथ, सबसे पहले।
            <span>© {new Date().getFullYear()} AP Today News 24</span>
          </div>
        </aside>
        <section className="login-form-panel">
          <LoginForm />
        </section>
      </div>
    </div>
  );
}

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminLoginScreen />;
  }

  await connectDB();

const items = await (News as any)
  .find({})
  .sort({ updatedAt: -1 })
  .limit(300)
  .lean();

  const news = items.map((item: any) => ({
    id: String(item._id),
    title: item.title || "",
    slug: item.slug || "",
    category: item.category || "",
    status: item.status || "draft",
    isBreaking: Boolean(item.isBreaking),
    updatedAt: item.updatedAt
      ? new Date(item.updatedAt).toISOString()
      : "",
  }));

  return (
    <div className="admin-page">
      <div className="admin-wrap">
        <AdminDashboard news={news} />
      </div>
    </div>
  );
}
