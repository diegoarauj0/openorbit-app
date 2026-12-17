import { usePeers } from "@/features/peers/hooks/usePeers.hook";
import { ConversationPanelComponent } from "../../components/conversationPanel/conversationPanel.component";
import { ConversationSidebarComponent } from "../../components/conversationSidebar/conversationSidebar.component";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import * as S from "./conversations.page.style";

export function ConversationsPage() {
  const peers = usePeers();
  const { t } = useTranslation("conversations");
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
    <S.Page aria-label={t("PAGE.ARIA_LABEL")}>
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
