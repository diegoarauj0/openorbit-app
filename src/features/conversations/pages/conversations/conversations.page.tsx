import { usePeerStorageContext } from "@/features/peers/contexts/peerStorage.context";
import { ConversationPanelComponent } from "../../components/conversationPanel/conversationPanel.component";
import { ConversationSidebarComponent } from "../../components/conversationSidebar/conversationSidebar.component";
import { useMemo, useState } from "react";
import * as S from "./conversations.page.styled";

export function ConversationsPage() {
  const { peers } = usePeerStorageContext();
  const [selectedPeerId, setSelectedPeerId] = useState<string | null>(null);

  const selectedPeer = useMemo(() => peers.find((peer) => peer.id === selectedPeerId) ?? null, [peers, selectedPeerId]);

  function handleSelectPeer(peerId: string) {
    setSelectedPeerId(peerId);
  }

  function handleBack() {
    setSelectedPeerId(null);
  }

  const isShowingConversation = selectedPeer !== null;

  return (
    <S.Page aria-label="Conversas">
      <S.ChatLayout $hasSelection={isShowingConversation}>
        <ConversationSidebarComponent
          peers={peers}
          selectedPeerId={selectedPeer?.id ?? null}
          onSelectPeer={handleSelectPeer}
          isHiddenOnMobile={isShowingConversation}
        />
        <ConversationPanelComponent
          key={selectedPeer?.id ?? "none"}
          peer={selectedPeer}
          isHiddenOnMobile={!isShowingConversation}
          onBack={handleBack}
        />
      </S.ChatLayout>
    </S.Page>
  );
}
