import DomainController from './DomainController'
import InvokableController from './InvokableController'
import NamedInvokableController from './NamedInvokableController'
import InvokablePlusController from './InvokablePlusController'
import PostController from './PostController'
import OptionalController from './OptionalController'
import ModelBindingController from './ModelBindingController'
import AuditEntryController from './AuditEntryController'
import UrlDefaultsController from './UrlDefaultsController'
import KeyController from './KeyController'
import ParameterNameController from './ParameterNameController'
import Nested from './Nested'
import TwoRoutesSameActionController from './TwoRoutesSameActionController'
import SharedUriController from './SharedUriController'
import SearchController from './SearchController'
import DisallowedMethodNameController from './DisallowedMethodNameController'
import NavigationItemController from './NavigationItemController'
import AnonymousMiddlewareController from './AnonymousMiddlewareController'

const Controllers = {
    DomainController: Object.assign(DomainController, DomainController),
    InvokableController: Object.assign(InvokableController, InvokableController),
    NamedInvokableController: Object.assign(NamedInvokableController, NamedInvokableController),
    InvokablePlusController: Object.assign(InvokablePlusController, InvokablePlusController),
    PostController: Object.assign(PostController, PostController),
    OptionalController: Object.assign(OptionalController, OptionalController),
    ModelBindingController: Object.assign(ModelBindingController, ModelBindingController),
    AuditEntryController: Object.assign(AuditEntryController, AuditEntryController),
    UrlDefaultsController: Object.assign(UrlDefaultsController, UrlDefaultsController),
    KeyController: Object.assign(KeyController, KeyController),
    ParameterNameController: Object.assign(ParameterNameController, ParameterNameController),
    Nested: Object.assign(Nested, Nested),
    TwoRoutesSameActionController: Object.assign(TwoRoutesSameActionController, TwoRoutesSameActionController),
    SharedUriController: Object.assign(SharedUriController, SharedUriController),
    SearchController: Object.assign(SearchController, SearchController),
    DisallowedMethodNameController: Object.assign(DisallowedMethodNameController, DisallowedMethodNameController),
    NavigationItemController: Object.assign(NavigationItemController, NavigationItemController),
    AnonymousMiddlewareController: Object.assign(AnonymousMiddlewareController, AnonymousMiddlewareController),
}

export default Controllers