// คืนรายการผลงานตามประเภทบริการ ถ้าเลือก "all" คืนทั้งหมด
export function filterProjects(projects, category) {
  if (!category || category === "all") return projects;
  return projects.filter((p) => p.category === category);
}
