import { PeerKeyPairAbsentRequired } from "@/features/auth/components/peerKeyPairAbsentRequired/peerKeyPairAbsentRequired.component";
import { KeySetupPage } from "@/features/auth/pages/keySetup/keySetup.page";

export function Component() {
  return (
    <PeerKeyPairAbsentRequired>
      <KeySetupPage />
    </PeerKeyPairAbsentRequired>
  );
}
