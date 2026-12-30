import { Routes } from '@angular/router';
import { SubscriptionsListing } from './Components/subscriptions-listing/subscriptions-listing';
import { ReaderCatalog } from './Components/reader-catalog/reader-catalog';
import { LibraryListing } from './Components/library-listing/library-listing';
import { ShelvesListing } from './Components/shelves-listing/shelves-listing';
import { CatalogListing } from './Components/catalog-listing/catalog-listing';
import { PublicationDetail } from './Components/publication-detail/publication-detail';
import { ReaderRegistration } from './Components/reader-registration/reader-registration';
import { ReaderProfile } from './Components/reader-profile/reader-profile';
import { PublicationSubmission } from './Components/publication-submission/publication-submission';
import { ReadingView } from './Components/reading-view/reading-view';
import { PublisherPublications } from './Components/publisher-publications/publisher-publications';
import { PublisherStatistics } from './Components/publisher-statistics/publisher-statistics';
import { Login } from './Components/login/login';
import { PendingSubscriptions } from './Components/pending-subscriptions/pending-subscriptions';
import { PublicationTypeRegistration } from './Components/publication-type-registration/publication-type-registration';
import { PendingPublicationsListing } from './Components/pending-publications-listing/pending-publications-listing';
import { PendingCommentsListing } from './Components/pending-comments-listing/pending-comments-listing';
import { PublicationTypesListing } from './Components/publication-types-listing/publication-types-listing';
import { GenresListing } from './Components/genres-listing/genres-listing';
import { SubscriptionPlansManagement } from './Components/subscription-plans-management/subscription-plans-management';
import { PublishersListing } from './Components/publishers-listing/publishers-listing';
import { PublisherAccess } from './Components/publisher-access/publisher-access';
import { CuratorAccess } from './Components/curator-access/curator-access';
import { authGuard } from './Utils/auth.guard';


// cada US acrescenta aqui a sua rota, ex.: { path: 'catalogo', component: CatalogListing },
// (as rotas do leitor, /leitor/:readerId/..., só abrem ao próprio leitor com sessão iniciada)
export const routes: Routes = [
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  { path: 'catalogo', component: CatalogListing },                             // US038
  { path: 'catalogo/:id', component: PublicationDetail },                      // US039
  { path: 'planos', component: ReaderRegistration },                           // US040
  { path: 'login', component: Login },                                         // US056/US057
  { path: 'area-editora', component: PublisherAccess },                        // entrada na área da editora
  { path: 'area-curador', component: CuratorAccess },                          // entrada na área do curador
  { path: 'leitor/:readerId/dados', component: ReaderProfile, canActivate: [authGuard('Reader')] },   // US041 + US057
  { path: 'leitor/:readerId/subscricoes', component: SubscriptionsListing, canActivate: [authGuard('Reader')] },   // US042
  { path: 'leitor/:readerId/catalogo', component: ReaderCatalog, canActivate: [authGuard('Reader')] },             // US043
  { path: 'leitor/:readerId/biblioteca', component: LibraryListing, canActivate: [authGuard('Reader')] },          // US044
  { path: 'leitor/:readerId/estantes', component: ShelvesListing, canActivate: [authGuard('Reader')] },            // US045
  { path: 'leitor/:readerId/biblioteca/:publicationId/ler', component: ReadingView, canActivate: [authGuard('Reader')] },   // US046
  { path: 'editora/:publisherId/submeter', component: PublicationSubmission }, // US049
  { path: 'editora/:publisherId/publicacoes', component: PublisherPublications },                          // US050
  { path: 'editora/:publisherId/publicacoes/:publicationId/corrigir', component: PublicationSubmission },  // US050
  { path: 'editora/:publisherId/estatisticas', component: PublisherStatistics },                          // US051
  { path: 'admin/subscricoes', component: PendingSubscriptions, canActivate: [authGuard('Administrator')] },              // US055
  { path: 'admin/tipos-publicacao', component: PublicationTypeRegistration, canActivate: [authGuard('Administrator')] },  // US056
  // (o curador ainda não tem login: é indicado no URL pelo id registado em api/Curators)
  { path: 'curador/:curatorId/publicacoes', component: PendingPublicationsListing },   // US052
  { path: 'curador/:curatorId/comentarios', component: PendingCommentsListing },       // US053
  { path: 'admin/tipos', component: PublicationTypesListing, canActivate: [authGuard('Administrator')] },          // US054
  { path: 'admin/generos', component: GenresListing, canActivate: [authGuard('Administrator')] },                  // US054
  { path: 'admin/planos', component: SubscriptionPlansManagement, canActivate: [authGuard('Administrator')] },     // US054
  { path: 'admin/editoras', component: PublishersListing, canActivate: [authGuard('Administrator')] },             // US054
];
