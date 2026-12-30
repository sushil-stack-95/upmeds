"use client";

import React, { useMemo, useState } from "react";
import { Stethoscope } from "lucide-react";
import type { PublicDoctorRecord } from "@/types/tenant";

export function TenantDoctorsView({
  doctors,
  primaryColor,
}: {
  doctors: PublicDoctorRecord[];
  primaryColor: string;
}) {
  const [department, setDepartment] = useState("ALL");

  const departments = useMemo(() => {
    const set = new Set<string>();
    doctors.forEach((d) => {
      if (d.department) set.add(d.department);
    });
    return ["ALL", ...Array.from(set)];
  }, [doctors]);

  const filtered = useMemo(() => {
    if (department === "ALL") return doctors;
    return doctors.filter((d) => d.department === department);
  }, [doctors, department]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Stethoscope className="w-5 h-5" style={{ color: primaryColor }} />
          <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
            Doctor Personal Mobile &amp; Home Address Protected
          </span>
        </div>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          aria-label="Filter by department"
          className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept === "ALL" ? "All Departments" : dept}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          No OPD doctors published yet.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold text-slate-900 text-base">{doc.name}</h2>
                  <p className="text-xs font-semibold" style={{ color: primaryColor }}>
                    {doc.degree}
                  </p>
                </div>
                <span className="text-xs font-extrabold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg">
                  {doc.fees}
                </span>
              </div>
              <div className="text-xs font-semibold text-slate-600">{doc.department}</div>
              <div className="text-xs font-semibold text-slate-700 pt-2 border-t border-slate-100">
                OPD Timing: {doc.opdTiming}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
