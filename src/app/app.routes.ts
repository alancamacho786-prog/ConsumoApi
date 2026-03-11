import { Routes } from '@angular/router';
import { ShowMessage } from './components/show-message/show-message';
import { NewMessage } from './components/new-message/new-message';

export const routes: Routes = [
    {
        path: 'Show-Message', component:ShowMessage
    },
    {
        path: 'Create-Message', component:NewMessage
    }
];
