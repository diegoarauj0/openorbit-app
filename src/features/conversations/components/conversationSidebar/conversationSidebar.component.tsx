import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { getPeerDisplayName, getPeerInitials } from "../../utils/conversationDisplay.util";
import * as S from "./conversationSidebar.component.style";

interface InterfaceConversationSidebarProps {
  peers: readonly InterfaceStoredPeer[];
  selectedPeerId: string | null;
  onSelectPeer: (peerId: string) => void;
  isHiddenOnMobile: boolean;
}

export function ConversationSidebarComponent(props: InterfaceConversationSidebarProps) {
  const { peers, selectedPeerId, onSelectPeer, isHiddenOnMobile } = props;
  const { t } = useTranslation("conversations");

  const [search, setSearch] = useState("");

  const filteredPeers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return peers;

    return peers.filter((peer) => {
      const name = getPeerDisplayName(peer).toLowerCase();
      const id = peer.id.toLowerCase();
      return name.includes(query) || id.includes(query);
    });
  }, [peers, search]);

  return (
    <S.Sidebar aria-label={t("SIDEBAR.ARIA_LABEL")} $isHiddenOnMobile={isHiddenOnMobile}>
      <S.Header>
        <S.Title>{t("SIDEBAR.TITLE")}</S.Title>
      </S.Header>

      <S.SearchArea>
        <S.SearchBox>
          <S.SearchIcon aria-hidden="true">
            <Search size={15} />
          </S.SearchIcon>
          <S.SearchInput
            type="text"
            placeholder={t("SIDEBAR.SEARCH_PLACEHOLDER")}
            aria-label={t("SIDEBAR.SEARCH_ARIA_LABEL")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && <S.SearchShortcut aria-hidden="true">esc</S.SearchShortcut>}
        </S.SearchBox>
      </S.SearchArea>

      <S.ContactList>
        <S.SectionLabel>{t("SIDEBAR.SECTION_SAVED_PEERS")}</S.SectionLabel>
        {peers.length === 0 ? (
          <S.EmptyState>
            <S.EmptyTitle>{t("SIDEBAR.EMPTY_TITLE")}</S.EmptyTitle>
            <S.EmptyDescription>{t("SIDEBAR.EMPTY_DESCRIPTION")}</S.EmptyDescription>
          </S.EmptyState>
        ) : filteredPeers.length === 0 ? (
          <S.EmptyState>
            <S.EmptyTitle>{t("SIDEBAR.NO_RESULTS_TITLE")}</S.EmptyTitle>
            <S.EmptyDescription>{t("SIDEBAR.NO_RESULTS_DESCRIPTION")}</S.EmptyDescription>
          </S.EmptyState>
        ) : (
          filteredPeers.map((peer) => {
            const isSelected = peer.id === selectedPeerId;
            const displayName = getPeerDisplayName(peer);

            return (
              <S.ContactButton
                key={peer.id}
                type="button"
                $isSelected={isSelected}
                onClick={() => onSelectPeer(peer.id)}
                aria-label={t("SIDEBAR.OPEN_CONVERSATION_ARIA", { name: displayName })}
                aria-pressed={isSelected}
              >
                <S.Avatar aria-hidden="true">
                  <S.AvatarText>{getPeerInitials(peer)}</S.AvatarText>
                  <S.AvatarStatus />
                </S.Avatar>

                <S.ContactInfo>
                  <S.ContactTopRow>
                    <S.ContactName>{displayName}</S.ContactName>
                    <S.ContactMeta>{t("SIDEBAR.META_NOW")}</S.ContactMeta>
                  </S.ContactTopRow>
                  <S.ContactPreview>{t("SIDEBAR.PREVIEW_HINT")}</S.ContactPreview>
                </S.ContactInfo>
              </S.ContactButton>
            );
          })
        )}
      </S.ContactList>
    </S.Sidebar>
  );
}
