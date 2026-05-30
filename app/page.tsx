"use client";

import Sidebar from "@/components/Sidebar";
import HeroCard from "@/components/HeroCard";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Course = {
  id: number;
  title: string;
  progress: number;
  color: string;
};

export default function Home() {

  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {

    async function fetchCourses() {

      const { data, error } = await supabase
        .from("courses")
        .select("*");

      if (data) {
        setCourses(data);
      }

      if (error) {
        console.log(error);
      }
    }

    fetchCourses();

  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex">

      <Sidebar />

      <section className="flex-1 p-6 md:p-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <HeroCard />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 min-h-[250px]"
          >
            <h2 className="text-2xl font-semibold mb-4">
              Activity
            </h2>

            <div className="flex items-end gap-3 h-40 mt-10">
              <div className="w-8 bg-violet-500 rounded-t-2xl h-20"></div>
              <div className="w-8 bg-violet-500 rounded-t-2xl h-32"></div>
              <div className="w-8 bg-violet-500 rounded-t-2xl h-16"></div>
              <div className="w-8 bg-violet-500 rounded-t-2xl h-36"></div>
              <div className="w-8 bg-violet-500 rounded-t-2xl h-24"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.03 }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 min-h-[250px]"
          >
            <h2 className="text-2xl font-semibold mb-6">
              Courses
            </h2>

            <div className="space-y-5">

              {courses.map((course) => (

                <div
                  key={course.id}
                  className="bg-zinc-800 rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between mb-3">

                    <p className="font-medium">
                      {course.title}
                    </p>

                    <span className="text-sm text-zinc-400">
                      {course.progress}%
                    </span>

                  </div>

                  <div className="w-full h-2 bg-zinc-700 rounded-full overflow-hidden">

                    <div
                      className={`h-full ${
                        course.color === "violet"
                          ? "bg-violet-500"
                          : "bg-cyan-500"
                      }`}
                      style={{ width: `${course.progress}%` }}
                    ></div>

                  </div>

                </div>

              ))}

            </div>
          </motion.div>

        </div>

      </section>

    </main>
  );
}