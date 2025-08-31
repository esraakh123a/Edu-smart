import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'src/app/services/messages.service';


@Component({
  selector: 'app-messages',
    templateUrl: './massage.component.html'
  })
export class MessagesComponent implements OnInit, AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  conversations: any[] = [];
  selectedChat: any = null;
  newMessage: string = '';
  userId: string = '123'; // هتجيبيها من الـ Auth
  conversationId: string = '';

  constructor(private messageService: MessageService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.conversationId = this.route.snapshot.paramMap.get('conversationId')!;
    this.loadConversations();

    if (this.conversationId) {
      this.selectChatById(this.conversationId);
    }
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }

  loadConversations() {
    this.messageService.getUserConversations(this.userId).subscribe((res: any) => {
      this.conversations = res;
    });
  }

  selectChat(chat: any) {
    this.selectedChat = chat;
    this.loadMessages(chat._id);
  }

  selectChatById(id: string) {
    this.messageService.getConversationById(id).subscribe((res: any) => {
      this.selectedChat = res;
    });
  }

  loadMessages(conversationId: string) {
    this.messageService.getMessages(conversationId).subscribe((res: any) => {
      if (this.selectedChat) {
        this.selectedChat.messages = res;
      }
    });
  }

  sendMessage() {
    if (this.newMessage.trim() !== '' && this.selectedChat) {
      this.messageService
        .sendMessage(this.selectedChat._id, this.userId, this.newMessage)
        .subscribe((res: any) => {
          this.selectedChat.messages.push(res);
          this.newMessage = '';
        });
    }
  }
}
