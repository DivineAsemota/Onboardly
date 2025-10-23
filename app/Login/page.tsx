import Link from "next/link";

export default function Login() {
  return (
    <div>
      <form>
        <input type="email" />
        <input type="name" />
        <input type="password" />
        <button type="submit">Log on</button>
      </form>
      <div>
        <p>
          If you do not have an account <Link href={"/Sign-up"}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
