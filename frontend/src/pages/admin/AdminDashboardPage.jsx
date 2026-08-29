import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        description="View application statistics and administration tools."
      />

      <Message>
        The admin dashboard will be created in Part 15.
      </Message>
    </div>
  );
}