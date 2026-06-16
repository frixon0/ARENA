import { getServerSession } from "next-auth";
import { authOptions } from "@repo/auth";

export default async function Page() {
  const session = await getServerSession(authOptions);

  return (
    <pre>
      {JSON.stringify(session, null, 2)}
    </pre>
  );
}