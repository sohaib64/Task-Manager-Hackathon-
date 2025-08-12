import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase";
import { useFormik } from "formik";
import { useState } from "react";
import { toast } from "sonner";
import * as Yup from "yup";

function AddTask() {
  const [loading, setLoading] = useState(false);
  const [user] = useAuthState(auth);

  const initialValues = {
    taskName: "",
    description: "",
    deadline: "",
  };

  const addTaskSchema = Yup.object().shape({
    taskName: Yup.string().required("Task Name is required"),
    description: Yup.string().required("Description is required"),
    deadline: Yup.date()
      .min(new Date(), "Deadline must be today or in the future")
      .required("Deadline is required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: addTaskSchema,
    onSubmit: async (values) => {
      if (!user) {
        toast("Please login first");
        return;
      }

      setLoading(true);
      try {
        const collectionRef = collection(db, "tasks");
        const taskNameToCheck = values.taskName.toLowerCase();

        const q = query(
          collectionRef,
          where("taskName", "==", taskNameToCheck),
          where("createdBy", "==", user.uid)
        );
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          toast("A task with this name already exists in your records.");
          setLoading(false);
          return;
        }

        const data = {
          taskName: values.taskName,
          description: values.description,
          deadline: values.deadline,
          status: "Pending",
          createdBy: user.uid,
          createdByEmail: user.email,
          timestamp: serverTimestamp(),
        };

        const docRef = await addDoc(collectionRef, data);
        if (docRef) {
          formik.resetForm();
          toast("Task has been added!");
        }
      } catch (error) {
        toast(error?.message);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="bg-gradient-to-r from-slate-700 via-gray-800 to-zinc-900 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 px-6 py-3"
          >
            Add Task
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl">
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-2xl bg-gradient-to-r from-slate-800 via-gray-700 to-zinc-800 bg-clip-text text-transparent dark:from-slate-200 dark:via-gray-300 dark:to-zinc-200 font-bold">
              Add New Task
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400 text-base">
              Please insert task details below to create your new task
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-6 py-6">
            <div className="grid gap-3">
              <Label htmlFor="taskName" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Task Name
              </Label>
              <Input
                id="taskName"
                name="taskName"
                type="text"
                value={formik.values.taskName}
                onChange={formik.handleChange}
                placeholder="Enter task name"
                className="h-12 border-gray-200 dark:border-gray-600 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 transition-all duration-200 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
              />
              {formik.errors.taskName && formik.touched.taskName && (
                <span className="text-red-500 text-xs flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  {formik.errors.taskName}
                </span>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Description
              </Label>
              <Input
                id="description"
                name="description"
                type="text"
                value={formik.values.description}
                onChange={formik.handleChange}
                placeholder="Enter description"
                className="h-12 border-gray-200 dark:border-gray-600 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 transition-all duration-200 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
              />
              {formik.errors.description && formik.touched.description && (
                <span className="text-red-500 text-xs flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  {formik.errors.description}
                </span>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="deadline" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Deadline
              </Label>
              <Input
                id="deadline"
                name="deadline"
                type="date"
                value={formik.values.deadline}
                onChange={formik.handleChange}
                className="h-12 border-gray-200 dark:border-gray-600 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 transition-all duration-200 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm"
              />
              {formik.errors.deadline && formik.touched.deadline && (
                <span className="text-red-500 text-xs flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  {formik.errors.deadline}
                </span>
              )}
            </div>
          </div>
          
          <DialogFooter className="gap-3 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="rounded-xl font-medium text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 px-6 py-3 transition-all duration-200"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="button"
              onClick={() => formik.submitForm()}
              disabled={loading || !user}
              className="bg-gradient-to-r from-slate-700 via-gray-800 to-zinc-900 hover:from-slate-800 hover:via-gray-900 hover:to-zinc-950 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:transform-none disabled:opacity-70 px-6 py-3"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </div>
              ) : (
                "Save Task"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}

export default AddTask;