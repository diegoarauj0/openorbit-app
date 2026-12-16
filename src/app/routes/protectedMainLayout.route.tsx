import { PeerKeyPairRequired } from "@/features/auth/components/peerKeyPairRequired/peerKeyPairRequired.component";
import { MainLayout } from "@/shared/layouts/main/main.layout";

export function Component() {
  return (
    <PeerKeyPairRequired>
      <MainLayout />
    </PeerKeyPairRequired>
  );
}
