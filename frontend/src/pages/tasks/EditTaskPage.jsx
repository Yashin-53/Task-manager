import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function EditTaskPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Edit Task"
        description="Update task information and status."
      />

      <Message>
        The task editing form will be created in Part 14.
      </Message>
    </div>
  );
}