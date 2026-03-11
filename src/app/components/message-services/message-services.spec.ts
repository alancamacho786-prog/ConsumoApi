import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageServices } from './message-services';

describe('MessageServices', () => {
  let component: MessageServices;
  let fixture: ComponentFixture<MessageServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageServices],
    }).compileComponents();

    fixture = TestBed.createComponent(MessageServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
