import React, { useState } from 'react';
import { BarChart3, Megaphone, MessageCircle } from 'lucide-react';
import { WhatsAppBroadcastTab } from '../../components/whatsapp/WhatsAppBroadcastTab';
import { WhatsAppCampaignsTab } from '../../components/whatsapp/WhatsAppCampaignsTab';
import { WhatsAppChatTab } from '../../components/whatsapp/WhatsAppChatTab';
import { Badge } from '../../components/ui/Badge';

export const WhatsAppPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'broadcast' | 'campaigns'>('chat');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
              WhatsApp Hub
            </h1>
            <Badge variant="green">Frontend Demo</Badge>
          </div>
          <p className="mt-1 text-sm text-neutral-500">
            Chat history, quick replies, contact broadcasts, scheduled messages, templates, and
            analytics.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
          {(
            [
              { id: 'chat', label: 'Chat History', icon: MessageCircle },
              { id: 'broadcast', label: 'Broadcast & Schedule', icon: Megaphone },
              { id: 'campaigns', label: 'Campaigns & Templates', icon: BarChart3 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'chat' && <WhatsAppChatTab />}
      {activeTab === 'broadcast' && <WhatsAppBroadcastTab />}
      {activeTab === 'campaigns' && <WhatsAppCampaignsTab />}
    </div>
  );
};
