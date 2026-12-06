"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import * as client from "../client";
import { useAccountContext } from "../../account/AccountContext";
import { isEnrolled, useEnrollmentsStore } from "../../store/enrollmentsStore";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const course = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const { currentUser } = useAccountContext();
  const enrollments = useEnrollmentsStore((state) => state.enrollments);
  const setEnrollments = useEnrollmentsStore((state) => state.setEnrollments);
  const [checkedUser, setCheckedUser] = useState<string | null>(null);
  const router = useRouter();
  // signed out users go sign in first, otherwise a quiz loads fine and then fails on submit
  const allowed =
    !!currentUser &&
    (checkedUser !== currentUser._id ||
      isEnrolled(enrollments, currentUser._id, courseId));

  useEffect(() => {
    if (!currentUser) return;
    const load = async () => {
      setEnrollments(await client.findMyEnrollments().catch(() => []));
      setCheckedUser(currentUser._id);
    };
    load();
  }, [currentUser, setEnrollments]);

  useEffect(() => {
    if (courses.length > 0) return;
    const load = async () => {
      setCourses(await client.fetchAllCourses());
    };
    load();
  }, [courses.length, setCourses]);

  useEffect(() => {
    if (!allowed) router.push(currentUser ? "/dashboard" : "/account/signin");
  }, [allowed, currentUser, router]);

  if (!allowed) return null;

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
        <span className="ms-2 text-base text-neutral-500">({course?._id})</span>
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
