"use client";

import { create } from "zustand";
import type enrollmentsJson from "../database/enrollments.json";

export type Enrollment = (typeof enrollmentsJson)[number];

type EnrollmentsStore = {
  enrollments: Enrollment[];
  enroll: (userId: string, courseId: string) => void;
  unenroll: (userId: string, courseId: string) => void;
  setEnrollments: (enrollments: Enrollment[]) => void;
};

export const useEnrollmentsStore = create<EnrollmentsStore>((set) => ({
  enrollments: [],
  enroll: (userId, courseId) =>
    set((state) => ({
      enrollments: [
        ...state.enrollments,
        { _id: crypto.randomUUID(), user: userId, course: courseId },
      ],
    })),
  unenroll: (userId, courseId) =>
    set((state) => ({
      enrollments: state.enrollments.filter(
        (e) => !(e.user === userId && e.course === courseId),
      ),
    })),
  setEnrollments: (enrollments) => set({ enrollments }),
}));

export function isEnrolled(
  enrollments: Enrollment[],
  userId: string,
  courseId: string,
) {
  return enrollments.some((e) => e.user === userId && e.course === courseId);
}
