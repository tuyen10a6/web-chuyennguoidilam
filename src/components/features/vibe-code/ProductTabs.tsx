import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tabs } from "@/components/ui/Tabs";
import { PRODUCT_TABS, type ProductCardData } from "@/data/vibe-code";

function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article className="card product">
      {product.preview}
      <div className="body">
        <h3>{product.title}</h3>
        <p>{product.text}</p>
        <div className="chips">
          <span className={`chip ${product.levelClass}`}>{product.level}</span>
          <span className="chip"><Icon name="clock" />{product.time}</span>
        </div>
      </div>
    </article>
  );
}

export function ProductTabs() {
  const tabs = PRODUCT_TABS.map((tab) => ({
    key: tab.key,
    label: tab.label,
    content: (
      <div className="grid g-3">
        {tab.products.map((product) => (
          <ProductCard key={product.title} product={product} />
        ))}
      </div>
    ),
  }));

  return (
    <section className="section section--alt" id="san-pham">
      <div className="wrap">
        <SectionHead
          eyebrow="Sản phẩm mẫu"
          title="Bạn có thể làm gì?"
          lead="Thời gian ghi trên thẻ là ví dụ ước tính cho người mới, làm vào buổi tối sau giờ làm."
        />
        <Tabs label="Loại sản phẩm" tabs={tabs} />
      </div>
    </section>
  );
}
