import AuthLayout from "../../components/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import GoogleButton from "../../components/ui/GoogleButton";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold">
        Welcome Back
      </h1>

      <p className="text-gray-500 mb-8">
        Login to your account.
      </p>

      <form className="space-y-5">

        <Input
          label="Email"
          type="email"
          placeholder="example@gmail.com"
           icon={<MdEmail className="text-gray-400" />}
        />

        <Input
          label="Password"
          type="password"
          placeholder="********"
          icon={<FaLock className="text-gray-400" />}
        />

        <Button>
          Login
        </Button>
        
        <GoogleButton/>


      </form>
      <Link
  to="/register"
  className="text-blue-600 hover:underline"
>
  Create an account
</Link>
    </AuthLayout>
  );
}