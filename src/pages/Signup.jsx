import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Yup from "yup";
import { auth, db } from "../firebase";
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { UserPlus, User, Mail, Lock } from "lucide-react";

function Signup() {
  const [loading, setLoading] = useState(false);
  const initialValues = {
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
  };

  const signupSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password Cannot be less than 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
  });
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: signupSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const createUser = await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        if (createUser) {
          await sendEmailVerification(auth.currentUser);
          await addDoc(collection(db, "users"), {
            name: values.name,
            email: values.email,
            timestamp: Date.now(),
          });
          toast(
            "User has been created. Please Verified your Email through Spam Section in your Gmail Account"
          );
          formik.resetForm();
          navigate("/login");
        }
      } catch (error) {
        toast(error.message);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100 flex justify-center items-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400/30 to-indigo-600/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400/30 to-pink-600/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-delay"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-300/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse"></div>
      </div>

      <Card className="w-full max-w-md relative backdrop-blur-xl bg-white/70 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] transform">
        <CardHeader className="text-center pb-6 pt-8">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-slate-700 via-gray-800 to-zinc-900 rounded-3xl flex items-center justify-center mb-6 shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-3">
            <UserPlus className="w-10 h-10 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-gray-700 to-zinc-800 bg-clip-text text-transparent mb-2">
            Create Account
          </CardTitle>
          <CardDescription className="text-gray-600 text-base">
            Join us today and get started
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8">
          <div className="flex flex-col gap-5">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700 ml-1">
                Full Name
              </Label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-slate-600 transition-colors duration-200" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  className="pl-12 h-13 border-2 border-gray-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all duration-200 hover:border-gray-300 rounded-xl text-gray-800 placeholder:text-gray-400 bg-white/50 backdrop-blur-sm"
                />
              </div>
              {formik.errors.name && formik.touched.name && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-red-600 text-sm font-medium">
                    {formik.errors.name}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">
                Email Address
              </Label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-slate-600 transition-colors duration-200" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  className="pl-12 h-13 border-2 border-gray-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all duration-200 hover:border-gray-300 rounded-xl text-gray-800 placeholder:text-gray-400 bg-white/50 backdrop-blur-sm"
                />
              </div>
              {formik.errors.email && formik.touched.email && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-red-600 text-sm font-medium">
                    {formik.errors.email}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700 ml-1">
                Password
              </Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-slate-600 transition-colors duration-200" />
                <Input
                  id="password"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  type="password"
                  placeholder="Create a password"
                  className="pl-12 h-13 border-2 border-gray-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all duration-200 hover:border-gray-300 rounded-xl text-gray-800 placeholder:text-gray-400 bg-white/50 backdrop-blur-sm"
                />
              </div>
              {formik.errors.password && formik.touched.password && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-red-600 text-sm font-medium">
                    {formik.errors.password}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700 ml-1">
                Confirm Password
              </Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-slate-600 transition-colors duration-200" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  type="password"
                  placeholder="Confirm your password"
                  className="pl-12 h-13 border-2 border-gray-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all duration-200 hover:border-gray-300 rounded-xl text-gray-800 placeholder:text-gray-400 bg-white/50 backdrop-blur-sm"
                />
              </div>
              {formik.errors.confirmPassword && formik.touched.confirmPassword && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-red-600 text-sm font-medium">
                    {formik.errors.confirmPassword}
                  </span>
                </div>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter className="px-8 pb-8">
          <div className="w-full space-y-6">
            <Button
              onClick={() => {
                formik.submitForm();
              }}
              disabled={loading}
              className="w-full h-14 bg-gradient-to-r from-slate-700 via-gray-800 to-zinc-900 hover:from-slate-800 hover:via-gray-900 hover:to-zinc-950 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:transform-none disabled:opacity-70 active:scale-[0.98]"
            >
              {loading ? (
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <UserPlus className="w-5 h-5" />
                  <span>Create Account</span>
                </div>
              )}
            </Button>

            <div className="text-center">
              <span className="text-gray-600 text-sm">Already have an account? </span>
              <Link
                to="/login"
                className="text-slate-700 hover:text-slate-900 font-semibold hover:underline transition-all duration-200 text-sm"
              >
                Sign In
              </Link>
            </div>
          </div>
        </CardFooter>
      </Card>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(1deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-1deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Signup;