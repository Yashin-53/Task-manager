import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function AdminTasksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="All Tasks"
        description="View tasks created by every user."
      />

      <Message>
        The administrator task table will be created in Part 15.
      </Message>
    </div>
  );
}