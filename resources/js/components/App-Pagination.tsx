import { router } from "@inertiajs/react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"

export default function AppPagination({
    meta,
    queryParams = {},
    routeName,
    projectId
}) {

    const currentPage = meta.current_page;
    const totalPages = meta.last_page;

    const goToPage = (page) => {
    const params = { ...queryParams, page };

    if (routeName === 'projects.show') {
        router.get(route(routeName, projectId), params, {
            preserveState: true,
            preserveScroll: true,
        });
    } else {
        router.get(route(routeName), params, {  // ✅ بدون projectId
            preserveState: true,
            preserveScroll: true,
        });
    }
};

    // const goToPage = (page) => {
    //     const params = {
    //         ...queryParams,
    //         page,
    //     };


    //     if (routeName === "projects.show") {
    //         router.get(route(routeName, projectId), params, {
    //             preserveState: true,
    //             preserveScroll: true,
    //         });
    //     }
    //     else {
    //         router.get(route(routeName), params, {
    //             preserveState: true,
    //             preserveScroll: true,
    //         });
    //     }
    // };


    const getPages = (current, total) => {
        if (total <= 1) return [1];

        const delta = 1;
        const pages = [];

        const start = Math.max(2, current - delta);
        const end = Math.min(total - 1, current + delta);

        pages.push(1);

        if (start > 2) pages.push("...");

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        if (end < total - 1) pages.push("...");

        pages.push(total); // ✅ أزلنا شرط total > 1 لأننا تحققنا في البداية

        return pages;
    };

    return (
        <Pagination className="mt-6">
            <PaginationContent>

                {/* Previous */}
                <PaginationItem>
                    <PaginationPrevious
                        onClick={() => goToPage(currentPage - 1)}
                        className={`cursor-pointer ${currentPage === 1
                                ? "pointer-events-none opacity-50"
                                : ""
                            }`}
                    />
                </PaginationItem>

                {/* Pages */}
                {getPages(currentPage, totalPages).map((page, index) => {
                    if (page === "...") {
                        return (
                            <PaginationItem key={`ellipsis-${index}`}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        );
                    }

    return (
        <PaginationItem key={`page-${page}`}>
            <PaginationLink
                onClick={() => goToPage(page)}
                isActive={currentPage === page}
                className="cursor-pointer"
            >
                {page}
            </PaginationLink>
        </PaginationItem>
    );
})}

                {/* Next */}
                <PaginationItem>
                    <PaginationNext
                        onClick={() => goToPage(currentPage + 1)}
                        className={`cursor-pointer ${currentPage >= totalPages
                                ? "pointer-events-none opacity-50"
                                : ""
                            }`}
                    />
                </PaginationItem>

            </PaginationContent>
        </Pagination>
    );
}