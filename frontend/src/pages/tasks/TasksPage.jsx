import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Tasks"
        description="View and manage your personal tasks."
      />

      <Message>
        The task dashboard will be created in Part 13.
      </Message>
    </div>
  );
}