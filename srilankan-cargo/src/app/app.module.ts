import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MasterPageComponent } from './master-page/master-page.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LatestNewsbarComponent } from './components/latest-newsbar/latest-newsbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import { FloatingButtonComponent } from './components/floating-button/floating-button.component';
import { MatIconModule } from '@angular/material/icon';
import { HomeComponent } from './pages/home/home.component';
import { SwiperModule } from 'swiper/angular';
import { MainCaroselItemComponent } from './components/slide-items/main-carosel-item/main-carosel-item.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from "@angular/material/form-field";
import {MatSelectModule} from "@angular/material/select";
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { HttpClientModule } from '@angular/common/http';
import {TextFieldModule} from '@angular/cdk/text-field';
import { WidgetsFlightScheduleComponent } from './components/widgets-flight-schedule/widgets-flight-schedule.component';
import { ProductCategoryItemComponent } from './components/product-category-item/product-category-item.component';
import { ProductCategoryModalComponent } from './components/product-category-modal/product-category-modal.component';
import { SpecialServiceItemComponent } from './components/special-service-item/special-service-item.component';
import { OurNetworkComponent } from './components/our-network/our-network.component';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { AboutSrilankanCargoComponent } from './pages/about-srilankan-cargo/about-srilankan-cargo.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { NewshightlightBannerItemComponent } from './components/slide-items/newshightlight-banner-item/newshightlight-banner-item.component';
import { RecentnewsHighlightItemComponent } from './components/slide-items/recentnews-highlight-item/recentnews-highlight-item.component';
import {NgDynamicBreadcrumbModule} from 'ng-dynamic-breadcrumb';
import { PageBannerComponent } from './components/page-banner/page-banner.component';
import { OurStoryComponent } from './pages/our-story/our-story.component';
import { OurFleetComponent } from './pages/our-fleet/our-fleet.component';
import { ThumbsGalleryViewerComponent } from './components/slide-items/thumbs-gallery-viewer/thumbs-gallery-viewer.component';
import {MatTabsModule} from '@angular/material/tabs';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { AngularCountriesFlagsModule } from 'angular-countries-flags';
import { SeatMapModalComponent } from './components/seat-map-modal/seat-map-modal.component'
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { OurNetworkPgComponent } from './pages/our-network-pg/our-network-pg.component';
import { OurNetworkItemComponent } from './components/slide-items/our-network-item/our-network-item.component';
import { FlightScheduleComponent } from './pages/flight-schedule/flight-schedule.component';
import { NewsHighlightsComponent } from './pages/news-highlights/news-highlights.component';
import {MatPaginatorModule} from '@angular/material/paginator';
import { NewsHighlightCardComponent } from './components/news-highlight-card/news-highlight-card.component';
import { JsonPipe } from '@angular/common';
import { NgbTypeahead, NgbTypeaheadModule,NgbAlertModule, NgbDatepickerModule, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { ProductCategoriesPgComponent } from './pages/product-categories-pg/product-categories-pg.component';
import { ProductsComponent } from './pages/products/products.component';
import { VerticalMaterialTabComponent } from './components/vertical-material-tab/vertical-material-tab.component';
import { SpecialServicesComponent } from './pages/special-services/special-services.component';
import { RequestQuoteComponent } from './pages/request-quote/request-quote.component';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { CargoCenterComponent } from './pages/cargo-center/cargo-center.component';
import { GroundHandlingComponent } from './pages/ground-handling/ground-handling.component';
import { HandlingReliabilityComponent } from './pages/handling-reliability/handling-reliability.component';
import { HandlingReliabilityTableComponent } from './pages/handling-reliability/handling-reliability-table/handling-reliability-table.component';
import { FacilitiesComponent } from './pages/facilities/facilities.component';
import { FacilitiesTabComponent } from './pages/facilities/facilities-tab/facilities-tab.component';
import { ChargesComponent } from './pages/charges/charges.component';
import { StatisticsComponent } from './pages/statistics/statistics.component';
import { VolumeCalculatorComponent } from './pages/volume-calculator/volume-calculator.component';
import { HelpSupportComponent } from './pages/help-support/help-support.component';
import { RestrictedCommoditiesComponent } from './pages/restricted-commodities/restricted-commodities.component';
import { ConditionsComponent } from './pages/conditions/conditions.component';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import {MatTableModule} from '@angular/material/table';
import { UldsPgComponent } from './pages/ulds-pg/ulds-pg.component';
import { GsaAdvertisementsComponent } from './pages/gsa-advertisements/gsa-advertisements.component';
import { UldsTabComponent } from './pages/ulds-pg/ulds-tab/ulds-tab.component';
import { LightgalleryModule } from 'lightgallery/angular';
import { SingleNewsPageComponent } from './pages/single-news-page/single-news-page.component';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { PreloaderComponent } from './components/preloader/preloader.component';
import { NetworkMapModalComponent } from './components/network-map-modal/network-map-modal.component';
import { SpecialServicesNewComponent } from './components/special-services-new/special-services-new.component';
import { ContactModelComponent } from './components/contact-model/contact-model.component';
import { ContactDetailsComponent } from './pages/contact-details/contact-details.component';
import { VerticalContactTabComponent } from './components/vertical-contact-tab/vertical-contact-tab.component';
import { CertificationsAndStandardsComponent } from './pages/certifications-and-standards/certifications-and-standards.component';
@NgModule({
    declarations: [
        AppComponent,
        MasterPageComponent,
        NavbarComponent,
        LatestNewsbarComponent,
        FooterComponent,
        FloatingButtonComponent,
        HomeComponent,
        MainCaroselItemComponent,
        WidgetsFlightScheduleComponent,
        ProductCategoryItemComponent,
        ProductCategoryModalComponent,
        SpecialServiceItemComponent,
        OurNetworkComponent,
        AboutSrilankanCargoComponent,
        AboutUsComponent,
        NewshightlightBannerItemComponent,
        RecentnewsHighlightItemComponent,
        PageBannerComponent,
        OurStoryComponent,
        OurFleetComponent,
        ThumbsGalleryViewerComponent,
        SeatMapModalComponent,
        OurNetworkPgComponent,
        OurNetworkItemComponent,
        FlightScheduleComponent,
        NewsHighlightsComponent,
        NewsHighlightCardComponent,
        ProductCategoriesPgComponent,
        ProductsComponent,
        VerticalMaterialTabComponent,
        SpecialServicesComponent,
        RequestQuoteComponent,
        CargoCenterComponent,
        GroundHandlingComponent,
        HandlingReliabilityComponent,
        HandlingReliabilityTableComponent,
        FacilitiesComponent,
        FacilitiesTabComponent,
        ChargesComponent,
        StatisticsComponent,
        VolumeCalculatorComponent,
        HelpSupportComponent,
        RestrictedCommoditiesComponent,
        ConditionsComponent,
        UldsPgComponent,
        GsaAdvertisementsComponent,
        UldsTabComponent,
        SingleNewsPageComponent,
        PreloaderComponent,
        NetworkMapModalComponent,
        SpecialServicesNewComponent,
        ContactModelComponent,
        ContactDetailsComponent,
        VerticalContactTabComponent,
        CertificationsAndStandardsComponent
    ],
    providers: [],
    bootstrap: [AppComponent],
    imports: [
        BrowserModule,
        AppRoutingModule,
        NgbModule,
        BrowserAnimationsModule,
        MatButtonModule,
        MatIconModule,
        SwiperModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        HttpClientModule,
        TextFieldModule,
        NgbDropdownModule,
        NgDynamicBreadcrumbModule,
        MatTabsModule,
        MatAutocompleteModule,
        FormsModule,
        ReactiveFormsModule,
        AngularCountriesFlagsModule,
        PdfViewerModule,
        MatPaginatorModule,
        JsonPipe,
        NgbTypeaheadModule,
        NgbDatepickerModule,
        NgbAlertModule,
        MatCheckboxModule,
        NgxExtendedPdfViewerModule,
        MatTableModule,
        LightgalleryModule,
        NgxSkeletonLoaderModule.forRoot()
    ]
})
export class AppModule { }
