import { SignIn } from "@/features/auth/components/sign-in";

/** Route for a session that ended while the app was open. */
export default function SessionEndedPage() {
  return <SignIn expired />;
}
