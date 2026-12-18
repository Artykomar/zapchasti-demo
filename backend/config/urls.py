from django.contrib import admin
from django.conf import settings
from django.urls import include, path

from apps.core.views import PublicSiteSettingsAPIView
from apps.catalog.views import CatalogDetailAPIView, CatalogListAPIView
from apps.imports.views import PriceImportAPIView
from apps.leads.views import CustomerRequestCreateAPIView
from apps.warehouse.views import owner_dashboard
from .views import admin_entry, health

urlpatterns = [
    path("admin/owner/", owner_dashboard, name="owner-dashboard"),
    path("admin/warehouse/", include("apps.warehouse.urls")),
    path("admin/", admin_entry, name="admin-entry"),
    path("admin/", admin.site.urls),
    path("api/health", health, name="health-no-slash"),
    path("api/health/", health, name="health"),
    path("api/site-settings", PublicSiteSettingsAPIView.as_view(), name="site-settings-no-slash"),
    path("api/site-settings/", PublicSiteSettingsAPIView.as_view(), name="site-settings"),
    path("api/catalog", CatalogListAPIView.as_view(), name="catalog-list-no-slash"),
    path("api/catalog/<slug:slug>", CatalogDetailAPIView.as_view(), name="catalog-detail-no-slash"),
    path("api/requests", CustomerRequestCreateAPIView.as_view(), name="request-create-no-slash"),
    path("api/imports/prices", PriceImportAPIView.as_view(), name="price-import-no-slash"),
    path("api/catalog/", include("apps.catalog.urls")),
    path("api/requests/", include("apps.leads.urls")),
    path("api/orders/", include("apps.orders.urls")),
    path("api/payments/", include("apps.payments.urls")),
    path("api/imports/", include("apps.imports.urls")),
]

admin.site.site_header = "Zemazap Admin"
admin.site.site_title = "Zemazap Admin"
admin.site.index_title = "Управление магазином"
admin.site.site_url = settings.ZEMAZAP_SITE_URL
admin.site.index_template = "warehouse/admin_index.html"
