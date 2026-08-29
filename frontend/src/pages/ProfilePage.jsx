import PageHeader from "../components/common/PageHeader.jsx";
import Message from "../components/common/Message.jsx";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="My Profile"
        description="View your account information."
      />

      <Message>
        The profile page will be connected to the backend in Part 15.
      </Message>
    </div>
  );
}