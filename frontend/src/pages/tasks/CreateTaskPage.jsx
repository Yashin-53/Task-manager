import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function CreateTaskPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Create Task"
        description="Add a new personal task."
      />

      <Message>
        The task creation form will be created in Part 13.
      </Message>
    </div>
  );
}