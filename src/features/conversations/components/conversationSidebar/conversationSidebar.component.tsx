import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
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
    <S.Sidebar aria-label="Lista de contatos" $isHiddenOnMobile={isHiddenOnMobile}>
      <S.Header>
        <S.Title>Conversas</S.Title>
      </S.Header>

      <S.SearchArea>
        <S.SearchBox>
          <S.SearchIcon aria-hidden="true">
            <Search size={15} />
          </S.SearchIcon>
          <S.SearchInput
            type="text"
            placeholder="Buscar contato..."
            aria-label="Buscar contato"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && <S.SearchShortcut aria-hidden="true">esc</S.SearchShortcut>}
        </S.SearchBox>
      </S.SearchArea>

      <S.ContactList>
        <S.SectionLabel>Peers salvos</S.SectionLabel>
        {peers.length === 0 ? (
          <S.EmptyState>
            <S.EmptyTitle>Nenhum peer salvo</S.EmptyTitle>
            <S.EmptyDescription>Salve um peer na tela de Peers para iniciar uma conversa.</S.EmptyDescription>
          </S.EmptyState>
        ) : filteredPeers.length === 0 ? (
          <S.EmptyState>
            <S.EmptyTitle>Nenhum resultado</S.EmptyTitle>
            <S.EmptyDescription>Nenhum contato corresponde à busca.</S.EmptyDescription>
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
                aria-label={`Abrir conversa com ${displayName}`}
                aria-pressed={isSelected}
              >
                <S.Avatar aria-hidden="true">
                  <S.AvatarText>{getPeerInitials(peer)}</S.AvatarText>
                  <S.AvatarStatus />
                </S.Avatar>

                <S.ContactInfo>
                  <S.ContactTopRow>
                    <S.ContactName>{displayName}</S.ContactName>
                    <S.ContactMeta>agora</S.ContactMeta>
                  </S.ContactTopRow>
                  <S.ContactPreview>Toque para abrir a conversa</S.ContactPreview>
                </S.ContactInfo>
              </S.ContactButton>
            );
          })
        )}
      </S.ContactList>
    </S.Sidebar>
  );
}
