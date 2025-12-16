import { Routes } from '@angular/router';
import { HomePageComponent } from './Components/home-page/home-page.component';
import { OrderingPageComponent } from './Components/ordering-page/ordering-page.component';
import { CartPageComponent } from './Components/cart-page/cart-page.component';
import { DetailsPageComponent } from './Components/details-page/details-page.component';
import { LoginPageComponent } from './Components/login-page/login-page.component';
import { RegisterPageComponent } from './Components/register-page/register-page.component';
import { UserPageComponent } from './Components/user-page/user-page.component';
import { orderingPageResolver } from './Resolvers/ordering-page.resolver';
import { cartResolver } from './Resolvers/cart.resolver';
import { userInfoResolver } from './Resolvers/user-info.resolver';

export const routes: Routes = [
    {path: "", component: HomePageComponent},
    {
        path: "order",
        loadComponent: () => import("./Components/ordering-page/ordering-page.component").then(m => m.OrderingPageComponent),
        resolve: {
            productsAndCategorys: orderingPageResolver 
        }
    },
    {
        path: "details",
        loadComponent: () => import("./Components/details-page/details-page.component").then(m => m.DetailsPageComponent)
    },
    {
        path: "cart",
        loadComponent: () => import("./Components/cart-page/cart-page.component").then(m => m.CartPageComponent),
        resolve: {
            cartProducts: cartResolver
        }
    },
    {
        path: "login",
        loadComponent: () => import("./Components/login-page/login-page.component").then(m => m.LoginPageComponent)
    },
    {
        path: "register",
        loadComponent: () => import("./Components/register-page/register-page.component").then(m => m.RegisterPageComponent)
    },
    {
        path: "user",
        loadComponent: () => import("./Components/user-page/user-page.component").then(m => m.UserPageComponent),
        resolve: {
            userInfo: userInfoResolver
        }
    }
];
