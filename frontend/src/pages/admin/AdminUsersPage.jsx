import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        description="View, activate and deactivate user accounts."
      />

      <Message>
        User administration will be created in Part 15.
      </Message>
    </div>
  );
}