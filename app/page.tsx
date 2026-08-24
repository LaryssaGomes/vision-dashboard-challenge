type User = {
  id: number;
  name: string;
  email: string;
  company: { name: string };
};

type Todo = { userId: number; id: number; completed: boolean };
type Post = { userId: number; id: number };

type CustomerRow = {
  id: number;
  name: string;
  company: string;
  orders: number;
  fulfilled: number;
  conversionRate: number;
  contentCount: number;
};

const API = "https://jsonplaceholder.typicode.com";

async function getData() {
  const [users, todos, posts] = await Promise.all([
    fetch(`${API}/users`).then((r) => r.json() as Promise<User[]>),
    fetch(`${API}/todos`).then((r) => r.json() as Promise<Todo[]>),
    fetch(`${API}/posts`).then((r) => r.json() as Promise<Post[]>),
  ]);
  return { users, todos, posts };
}

// jsonplaceholder has no ecommerce fields, so each user's todos stand in for
// "orders" and `completed` for "fulfilled/converted" — the only fields in the
// API with the right shape (a count of attempts vs. a count of successes) to
// build a conversion-style metric per customer.
function buildRows(users: User[], todos: Todo[], posts: Post[]): CustomerRow[] {
  return users.map((user) => {
    const userTodos = todos.filter((t) => t.userId === user.id);
    const fulfilled = userTodos.filter((t) => t.completed).length;
    const orders = userTodos.length;
    return {
      id: user.id,
      name: user.name,
      company: user.company.name,
      orders,
      fulfilled,
      conversionRate: orders === 0 ? 0 : fulfilled / orders,
      contentCount: posts.filter((p) => p.userId === user.id).length,
    };
  });
}

function pct(n: number) {
  return `${(n * 100).toFixed(0)}%`;
}

export default async function Page() {
  const { users, todos, posts } = await getData();
  const rows = buildRows(users, todos, posts);

  const totalOrders = todos.length;
  const totalFulfilled = todos.filter((t) => t.completed).length;
  const overallConversionRate = totalFulfilled / totalOrders;
  const avgContentPerCustomer = posts.length / users.length;

  const bestPerforming = [...rows]
    .sort((a, b) => b.conversionRate - a.conversionRate)
    .slice(0, 5);

  const atRisk = [...rows]
    .sort((a, b) => a.conversionRate - b.conversionRate)
    .slice(0, 5);

  return (
    <main>
      <header className="page-header">
        <h1>Customer Conversion &amp; Engagement Dashboard</h1>
        <p>
          One useful metric turned into a decision tool: which customers are
          converting, and which look like they&apos;re about to churn.
        </p>
        <div className="note">
          <strong>Data note:</strong> this pulls live from{" "}
          <a href="https://jsonplaceholder.typicode.com">jsonplaceholder</a>,
          which has no real ecommerce fields. Each user&apos;s <code>todos</code>{" "}
          stand in for orders and <code>completed</code> stands in for
          fulfilled/converted — it&apos;s the only pair of fields shaped like an
          attempt-vs-success ratio, so it&apos;s what a conversion-rate metric
          would look like once real order data is wired in.
        </div>
      </header>

      <div className="cards">
        <div className="card">
          <div className="label">Customers</div>
          <div className="value">{users.length}</div>
        </div>
        <div className="card">
          <div className="label">Total Orders</div>
          <div className="value">{totalOrders}</div>
        </div>
        <div className="card">
          <div className="label">Overall Conversion</div>
          <div className="value">{pct(overallConversionRate)}</div>
        </div>
        <div className="card">
          <div className="label">Avg. Content / Customer</div>
          <div className="value">{avgContentPerCustomer.toFixed(1)}</div>
        </div>
      </div>

      <section>
        <h2>Top performing customers</h2>
        <p className="subtitle">Highest order-to-fulfillment conversion rate.</p>
        <CustomerTable rows={bestPerforming} riskColor={false} />
      </section>

      <section>
        <h2>At risk of churn</h2>
        <p className="subtitle">
          Lowest conversion rate — the group worth a retention nudge first.
        </p>
        <CustomerTable rows={atRisk} riskColor={true} />
      </section>

      <footer>
        Built for the Vision Ecommerce practical challenge. Source on{" "}
        <a href="https://github.com/LaryssaGomes/vision-dashboard-challenge">
          GitHub
        </a>
        .
      </footer>
    </main>
  );
}

function CustomerTable({
  rows,
  riskColor,
}: {
  rows: CustomerRow[];
  riskColor: boolean;
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Company</th>
          <th>Orders</th>
          <th>Fulfilled</th>
          <th>Conversion</th>
          <th>Content</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.name}</td>
            <td>{row.company}</td>
            <td>{row.orders}</td>
            <td>{row.fulfilled}</td>
            <td>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div className="bar-track">
                  <div
                    className={`bar-fill${riskColor ? " risk" : ""}`}
                    style={{ width: pct(row.conversionRate) }}
                  />
                </div>
                <span className="pct">{pct(row.conversionRate)}</span>
              </div>
            </td>
            <td>{row.contentCount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
