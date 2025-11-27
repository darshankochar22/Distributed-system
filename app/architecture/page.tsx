import DashboardPageLayout from "@/components/dashboard/layout"
import ArchitectureDiagram from "@/components/architecture/diagram"
import BracketsIcon from "@/components/icons/brackets"

export default function ArchitecturePage() {
  return (
    <DashboardPageLayout
      header={{
        title: "Platform Architecture",
        description: "Layered view of ChronoViz systems & future integrations",
        icon: BracketsIcon,
      }}
    >
      <ArchitectureDiagram />
    </DashboardPageLayout>
  )
}

