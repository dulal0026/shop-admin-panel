import ModulePlaceholder from
  "@/components/admin/shared/ModulePlaceholder";
import {Loader } from "lucide-react";

export default function CustomersPage() {
  return (
    <div>
  <ModulePlaceholder
      title="Suppliers"
      description="Manage supplier information."
      icon="👥"
    />
    <Loader></Loader>
    </div>
  
  );
}