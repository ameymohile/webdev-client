"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import * as client from "../../client";
import { useModulesStore, type CourseModule } from "../../../store/modulesStore";
import { useAccountContext } from "../../../account/AccountContext";

export default function Modules() {
  const { cid } = useParams();
  const courseId = String(cid);
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const addModule = useModulesStore((state) => state.addModule);
  const deleteModule = useModulesStore((state) => state.deleteModule);
  const updateModule = useModulesStore((state) => state.updateModule);
  const { currentUser } = useAccountContext();
  // students can look at modules but not change them
  const canEdit = !!currentUser && currentUser.role !== "STUDENT";

  useEffect(() => {
    const load = async () => {
      setModules(await client.findModulesForCourse(courseId));
    };
    load();
  }, [courseId, setModules]);

  const onAddModule = async (moduleName: string) => {
    const created = await client.createModuleForCourse(courseId, {
      name: moduleName,
    });
    addModule(created);
  };
  const onRemoveModule = async (moduleId: string) => {
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };
  const onUpdateModule = async (module: CourseModule) => {
    // server sends back a status, not the module, so keep our copy
    await client.updateModule(module);
    updateModule(module);
  };

  return (
    <div>
      {canEdit && <ModulesControls onAddModule={onAddModule} />}
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module) => (
          <Module
            key={module._id}
            module={module}
            onUpdateModule={onUpdateModule}
            onRemoveModule={onRemoveModule}
            canEdit={canEdit}
          />
        ))}
      </ul>
    </div>
  );
}
