import * as S from "./conversationPanelEmptyState.component.style";

export function ConversationPanelEmptyStateComponent() {
  return (
    <>
      <S.EmptyHeader aria-hidden="true" />
      <S.EmptyPanel>
        <S.EmptyPanelIcon aria-hidden="true">◎</S.EmptyPanelIcon>
        <S.EmptyPanelTitle>Selecione uma conversa</S.EmptyPanelTitle>
        <S.EmptyPanelDescription>Escolha um contato na lista para visualizar a conversa.</S.EmptyPanelDescription>
      </S.EmptyPanel>
    </>
  );
}
