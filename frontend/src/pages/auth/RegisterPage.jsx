import PageHeader from "../../components/common/PageHeader.jsx";
import Message from "../../components/common/Message.jsx";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <PageHeader
        title="Create Account"
        description="Register to start managing your tasks."
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <Message>
          The registration form will be created in Part 12.
        </Message>
      </div>
    </div>
  );
}