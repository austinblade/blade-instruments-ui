import * as React from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Button } from '@/components/ui/button'
import { Message, MessageAvatar, MessageContent, MessageHeader } from '@/components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller'

// The thread on content/components/message-scroller.mdx.

type Entry = { id: string; from: 'them' | 'me'; text: string }

const seed: Entry[] = Array.from({ length: 14 }, (_, index) => ({
  id: `seed-${index}`,
  from: index % 3 === 0 ? 'me' : 'them',
  text:
    index % 3 === 0
      ? 'Agreed. Ship it behind a flag first.'
      : `Message ${index + 1}. The scroller keeps the newest message in view while you are at the bottom.`,
}))

export function MessageScrollerDemo({ autoScroll = true }: { autoScroll?: boolean }) {
  const [entries, setEntries] = React.useState(seed)

  const send = () =>
    setEntries((current) => [
      ...current,
      {
        id: `new-${current.length}`,
        from: current.length % 2 === 0 ? 'me' : 'them',
        text: `New message ${current.length + 1}.`,
      },
    ])

  return (
    <div className="flex h-96 w-full min-w-0 flex-col gap-2">
      <MessageScrollerProvider autoScroll={autoScroll} defaultScrollPosition="end">
        <MessageScroller className="min-h-0 flex-1" variant="outline">
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {entries.map((entry, index) => (
                <MessageScrollerItem key={entry.id} messageId={entry.id} scrollAnchor={index === entries.length - 1}>
                  <Message align={entry.from === 'me' ? 'end' : 'start'}>
                    {entry.from === 'them' ? (
                      <MessageAvatar>
                        <Avatar size="sm">
                          <AvatarFallback>AB</AvatarFallback>
                        </Avatar>
                      </MessageAvatar>
                    ) : null}
                    <MessageContent>
                      {entry.from === 'them' ? <MessageHeader>Alex</MessageHeader> : null}
                      <Bubble variant={entry.from === 'me' ? 'default' : 'muted'}>
                        <BubbleContent>{entry.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="end" />
        </MessageScroller>
      </MessageScrollerProvider>

      <Button size="sm" variant="outline" className="w-fit" onClick={send}>
        Send a message
      </Button>
    </div>
  )
}
